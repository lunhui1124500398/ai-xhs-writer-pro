// 线上部署在 Netlify：普通函数的流式响应最多只能运行 10 秒，而生成一篇笔记要 15–40 秒，
// 所以由 Edge Function 接管 /api/generate（它只限制 CPU 时间，等待 AI 返回的时间不计入）
import { handleGenerate } from '../../app/lib/generate.js'

export default request => handleGenerate(request, Netlify.env.get('DEEPSEEK_API_KEY'))

export const config = { path: '/api/generate', method: 'POST' }
