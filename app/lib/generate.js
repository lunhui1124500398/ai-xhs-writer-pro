// 生成笔记的核心逻辑：校验输入 → 拼接提示词 → 调用 DeepSeek，把结果以纯文本流返回。
// 本地开发的 Next.js 接口（app/api/generate/route.js）和线上的 Netlify Edge Function
// （netlify/edge-functions/generate.js）都调用这里，改提示词只需要改这个文件。

// 公开部署后任何人都能调用这个接口，限制各项输入的长度，避免超长内容消耗 API 额度
const FIELDS = {
  topic: ['笔记主题', 100],
  style: ['文案风格', 20],
  content: ['想要表达的内容', 1000],
  other: ['其他要求', 500],
}

// DeepSeek 的流式输出偶尔会写到一半停住、连接却不断开，所以要自己判断是否卡住：
// 正文写到一半超过 10 秒没有新内容就算卡住；第一个字之前 DeepSeek 可能在排队，多等一会
const STALL_MS = 10000
const FIRST_TOKEN_MS = 25000
// 卡住后最多自动重连 2 次，再不行就报错让用户重试
const MAX_RETRIES = 2

function buildPrompt({ topic, style, content, other }) {
  return `你是一个资深小红书文案创作者，擅长写出高互动、高收藏的爆款笔记。请根据以下信息创作一篇小红书文案。

【笔记主题】${topic}
【文案风格】${style}
${content ? `【想要表达的内容】${content}` : ''}
${other ? `【其他要求】${other}` : ''}

创作要求：
1. 先写一个吸引人的标题（可用数字、提问、反差、感叹等技巧，标题单独一行）
2. 正文生动有趣，符合小红书用户的阅读习惯，有节奏感
3. 适当使用 emoji 让文案更活泼，但不要堆砌
4. 文末添加 3-5 个相关话题标签（用 # 开头）
5. 正文控制在 200-400 字左右
6. 直接输出文案，不要加任何解释说明`
}

function requestDeepSeek(prompt, written, apiKey, signal) {
  const messages = [{ role: 'user', content: prompt }]
  // 已经写出一部分时，用 DeepSeek 的前缀续写（beta 接口）从断点接着写，前端看到的文字不会重复
  if (written) messages.push({ role: 'assistant', content: written, prefix: true })
  return fetch(`https://api.deepseek.com${written ? '/beta' : ''}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages,
      temperature: 0.8,
      max_tokens: 1024,
      stream: true,
    }),
    signal,
  })
}

// 读取 DeepSeek 的 SSE 事件流，把每段新文字交给 onText。正常写完返回 'done'，超时没有新内容返回 'stalled'
async function relay(res, onText, started) {
  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let deadline = Date.now() + (started ? STALL_MS : FIRST_TOKEN_MS)
  let timer

  try {
    for (;;) {
      const timeout = new Promise(resolve => {
        timer = setTimeout(resolve, deadline - Date.now(), 'stalled')
      })
      const result = await Promise.race([reader.read(), timeout])
      clearTimeout(timer)
      if (result === 'stalled') return 'stalled'
      if (result.done) return 'done'

      buffer += decoder.decode(result.value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop()

      for (const line of lines) {
        if (!line.startsWith('data:')) continue
        const data = line.slice(5).trim()
        if (data === '[DONE]') return 'done'
        try {
          const choice = JSON.parse(data).choices?.[0]
          if (choice?.delta?.content) {
            onText(choice.delta.content)
            deadline = Date.now() + STALL_MS
          }
          // 已经写完就不必等 DeepSeek 关闭连接
          if (choice?.finish_reason) return 'done'
        } catch {}
      }
    }
  } finally {
    clearTimeout(timer)
    reader.cancel().catch(() => {})
  }
}

export async function handleGenerate(request, apiKey) {
  const body = await request.json().catch(() => null)
  const input = {}
  for (const [key, [label, max]] of Object.entries(FIELDS)) {
    const value = typeof body?.[key] === 'string' ? body[key].trim() : ''
    if (value.length > max) {
      return Response.json({ error: `${label}最多 ${max} 字，精简一下再试试吧` }, { status: 400 })
    }
    input[key] = value
  }

  if (!input.topic) {
    return Response.json({ error: '请输入笔记主题' }, { status: 400 })
  }

  const prompt = buildPrompt(input)
  let aborter = new AbortController()
  let res
  try {
    res = await requestDeepSeek(prompt, '', apiKey, aborter.signal)
  } catch (e) {
    return Response.json({ error: '网络错误，请检查连接后重试' }, { status: 500 })
  }

  if (!res.ok || !res.body) {
    console.error('DeepSeek API error:', res.status, await res.text())
    return Response.json({ error: 'AI 服务暂时不可用，请稍后重试' }, { status: 502 })
  }

  // 把 DeepSeek 的 SSE 事件流转换成纯文本流，前端边收边显示；中途卡住或断开时自动从断点续写
  const encoder = new TextEncoder()
  let written = ''
  let cancelled = false

  const stream = new ReadableStream({
    async start(controller) {
      const onText = text => {
        written += text
        if (!cancelled) controller.enqueue(encoder.encode(text))
      }
      for (let retry = 0; ; retry++) {
        const outcome = await relay(res, onText, written.length > 0).catch(() => 'stalled')
        if (cancelled) return
        if (outcome === 'done') return controller.close()
        if (retry >= MAX_RETRIES) return controller.error(new Error('DeepSeek stream stalled'))

        console.warn(`DeepSeek stream stalled after ${written.length} chars, retrying (${retry + 1}/${MAX_RETRIES})`)
        aborter.abort()
        aborter = new AbortController()
        try {
          res = await requestDeepSeek(prompt, written, apiKey, aborter.signal)
          if (!res.ok || !res.body) throw new Error(`DeepSeek API error: ${res.status}`)
        } catch (e) {
          if (!cancelled) controller.error(e)
          return
        }
      }
    },
    cancel() {
      cancelled = true
      aborter.abort()
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
    },
  })
}
