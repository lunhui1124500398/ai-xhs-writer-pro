export const FREE_DAILY_LIMIT = 5

export const PLANS = [
  {
    id: 'free',
    name: '免费体验版',
    shortName: '免费版',
    badge: '免注册直接用',
    priceText: '¥0',
    unit: '/ 永久',
    subPrice: '适合刚起步的创作者',
    amountCents: 0,
    currency: 'CNY',
    billingType: 'free',
    audience: '刚开始写小红书的新手、偶尔发探店或日常笔记的个人用户',
    summary: '打开网页就能体验完整 AI 流式写作，先看到真实效果再决定升级。',
    ctaLabel: '立即免费创作',
    ctaHref: '/',
    waffoProductId: null,
    features: [
      '每日 5 次 AI 流式生成',
      '覆盖种草、探店、干货等 6 种风格',
      '自动匹配 20 字内标题与 3-5 个话题',
      '实时模拟小红书手机封面预览',
      '最近 10 条历史记录保存与复制',
    ],
  },
  {
    id: 'pro-monthly',
    name: 'Pro 月付版',
    shortName: 'Pro 月付',
    badge: '最受欢迎',
    highlight: true,
    priceText: '¥19',
    unit: '/ 月',
    subPrice: '约合 $2.9/月 · 随时可取消',
    amountCents: 1900,
    currency: 'CNY',
    billingType: 'subscription',
    audience: '日更或周更个人博主、副业起号创作者、兼职种草写手',
    summary: '一杯奶茶的价格，换回一个月高频创作与无限历史记录沉淀。',
    ctaLabel: '测试支付开通 Pro 月付',
    ctaHref: '/checkout?plan=pro-monthly',
    waffoProductId: 'PROD_XHS_PRO_MONTHLY',
    features: [
      '每日无限次 AI 高速流式生成',
      '无上限云端历史记录与检索回看',
      '全部 6 种文案风格与自定义细节指令',
      '优先使用多版爆款标题对比（规划中）',
      '违禁词与限流词自查工具（规划中）',
    ],
  },
  {
    id: 'pro-yearly',
    name: 'Pro 年付版',
    shortName: 'Pro 年付',
    badge: '年付省 26%',
    priceText: '¥168',
    unit: '/ 年',
    subPrice: '折合 ¥14/月 · 相比月付立省 ¥60',
    amountCents: 16800,
    currency: 'CNY',
    billingType: 'subscription',
    audience: '全职博主、本地生活探店达人、淘宝/小红书店铺运营者',
    summary: '适合长期持续更新的账号，摊薄单月成本，锁定全年新功能内测。',
    ctaLabel: '测试支付开通 Pro 年付',
    ctaHref: '/checkout?plan=pro-yearly',
    waffoProductId: 'PROD_XHS_PRO_YEARLY',
    features: [
      '包含 Pro 月付版全部无限创作权益',
      '折合每月仅 ¥14，全年立省 ¥60',
      '品牌口吻与专属人设模板保存（规划中）',
      '批量主题起稿与封面大字报导出（规划中）',
      '新功能优先内测与反馈通道',
    ],
  },
]

export const CREDIT_PACK = {
  id: 'credits-30',
  name: '创作点数包 · 30 次',
  shortName: '30 次点数包',
  badge: '按次弹性 · 永不过期',
  priceText: '¥9.9',
  unit: '/ 30 次',
  subPrice: '单次低至 ¥0.33 · 无需绑定订阅',
  amountCents: 990,
  currency: 'CNY',
  billingType: 'credits',
  credits: 30,
  audience: '不想办月卡、只在新品上线或大促节点集中发笔记的轻量创作者',
  summary: '低门槛单次付费补充额度，和每日免费次数叠加使用，用完再买无负担。',
  ctaLabel: '测试购买 30 次点数包',
  ctaHref: '/checkout?plan=credits-30',
  waffoProductId: 'PROD_XHS_CREDITS_30',
  features: [
    '30 次 Pro 级 AI 文案生成额度',
    '永久有效不过期，不按月清零',
    '可与每日免费体验额度叠加使用',
    '同步解锁完整云端历史记录回看',
  ],
}

export const ALL_PAYABLE_PLANS = [PLANS[1], PLANS[2], CREDIT_PACK]

export function findPayablePlan(planId) {
  return ALL_PAYABLE_PLANS.find(p => p.id === planId) || PLANS[1]
}

export function formatYuan(amountCents) {
  const yuan = amountCents / 100
  return Number.isInteger(yuan) ? `¥${yuan}` : `¥${yuan.toFixed(1)}`
}

export const COMPARISON_ROWS = [
  {
    feature: 'AI 流式生成额度',
    free: '每日 5 次',
    monthly: '无限次',
    yearly: '无限次',
    credits: '30 次（永不过期）',
  },
  {
    feature: '6 种爆款文案风格',
    free: '全部开放',
    monthly: '全部开放',
    yearly: '全部开放',
    credits: '全部开放',
  },
  {
    feature: '手机端小红书实时预览',
    free: '支持',
    monthly: '支持',
    yearly: '支持',
    credits: '支持',
  },
  {
    feature: '云端历史记录与检索',
    free: '最近 10 条',
    monthly: '无限条保存',
    yearly: '无限条保存',
    credits: '无限条保存',
  },
  {
    feature: '多版标题对比 / 违禁词自查',
    free: '基础提示',
    monthly: '优先上线解锁',
    yearly: '优先上线解锁',
    credits: '按次可用',
  },
  {
    feature: '专属品牌人设与模板库',
    free: '—',
    monthly: '标准额度',
    yearly: '优先体验',
    credits: '—',
  },
  {
    feature: '扣费与续费方式',
    free: '永久免费',
    monthly: '按月订阅，随时取消',
    yearly: '按年订阅，省 26%',
    credits: '一次性买断，无续费',
  },
  {
    feature: '参考定价',
    free: '¥0',
    monthly: '¥19 / 月',
    yearly: '¥168 / 年',
    credits: '¥9.9 / 30 次',
  },
]

export const PRICING_REASONS = [
  {
    title: 'Freemium 降低首次体验阻力',
    body: '小红书创作者最怕“先交钱才发现写出来一股机械味”。首页免注册直接提供每日 5 次免费生成，让访客 30 秒内验证文案质量，再自然过渡到付费升级。',
  },
  {
    title: '订阅 + 点数包覆盖两类频率',
    body: '高频日更博主希望按月固定支出（¥19/月）不再算次数；偶发大促或兼职探店用户更抗拒自动续费，因此补充 ¥9.9/30 次永久点数包，把原本流失的轻度用户也接住。',
  },
  {
    title: '参考 API 成本与行业价格锚点',
    body: '基于 DeepSeek 流式接口实测，每篇 400 token 左右的笔记推理成本约 0.1–0.2 分；市面同类中文社媒 AI 工具月卡普遍在 ¥19–¥49。定价 ¥19/月（年付折合 ¥14/月）既保留充足毛利，也处于一杯咖啡/奶茶的冲动决策区间。',
  },
]
