export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://ai-xhs-writer.netlify.app'
).replace(/\/$/, '')

export const SITE_NAME = '小红书文案助手'

export const SITE_TITLE = '小红书文案助手｜AI 一键生成爆款小红书笔记标题与正文'

export const SITE_DESCRIPTION =
  '输入笔记主题与风格，AI 实时流式生成带吸睛标题、自然 emoji 排版和精准话题标签的小红书文案，支持云端历史记录保存与一键复制。'

export const DEFAULT_KEYWORDS = [
  '小红书文案生成器',
  '小红书 AI 写作',
  '小红书爆款标题',
  '小红书种草文案模板',
  '探店文案生成',
  '小红书笔记排版',
]
