import { handleGenerate } from '../../lib/generate'

// 流式输出会让函数保持运行直到生成结束，放宽部署平台（如 Vercel）的默认时长限制
export const maxDuration = 60

export function POST(request) {
  return handleGenerate(request, process.env.DEEPSEEK_API_KEY)
}
