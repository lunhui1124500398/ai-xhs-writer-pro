import Link from 'next/link'
import Footer from '../components/Footer'
import { IconArrowRight, IconBook, IconCrown, IconSparkles } from '../components/Icons'
import { STYLES } from '../lib/presets'
import { SITE_URL } from '../lib/site'

export const metadata = {
  title: '小红书 AI 文案工具常见问题 FAQ 与爆款笔记结构拆解',
  description:
    '解答小红书 AI 文案生成器的常见疑问：免费次数、20 字标题控字、如何去除 AI 味避免限流、6 种风格适用场景、历史记录保存与 Pro 套餐测试支付说明。',
  alternates: { canonical: '/faq' },
  openGraph: {
    title: '小红书 AI 文案工具常见问题 FAQ｜小红书文案助手',
    description:
      '拆解小红书爆款笔记的 4 段核心结构，汇总创作者高频关心的去 AI 味、违禁词与免费额度问题。',
    url: `${SITE_URL}/faq`,
  },
}

const STRUCTURE_BLOCKS = [
  {
    step: '01',
    title: '20 字以内的吸睛标题',
    detail:
      '小红书发现页只展示首图和前 20 个字左右的标题。优先放人群标签、具体数字或反差结论，例如「学生党百元彩妆｜4 件用到空瓶」，避免空泛形容词。',
  },
  {
    step: '02',
    title: '3 秒留人的开头痛点或场景',
    detail:
      '第一段控制在 2–3 句以内，直接抛出具体场景（换季卡粉、周末不知道去哪、二战焦虑）或核心结果，让刷到的人产生“这说的就是我”的代入感。',
  },
  {
    step: '03',
    title: '短句分点 + 适度 Emoji 的正文',
    detail:
      '手机屏幕阅读节奏快，每段建议不超过 3 行，配合空行和 3–5 个语义贴合的 emoji 切分视觉重点，方便读者截图收藏或快速扫读。',
  },
  {
    step: '04',
    title: '互动提问收尾 + 3–5 个垂直话题',
    detail:
      '结尾放一句低门槛提问（例如“你最常踩雷的是哪款？”）提升评论率；标签优先选精准细分词（如 #敏感肌底妆），少堆泛流量大词。',
  },
]

const FAQS = [
  {
    q: '小红书文案助手需要注册账号或自己准备 API Key 吗？',
    a: '不需要。打开首页输入主题、选好风格即可直接生成，服务器端已经接通 DeepSeek 流式接口，不需要访客配置密钥，也没有繁琐的注册步骤。',
  },
  {
    q: '免费版和 Pro 会员、点数包有什么区别？',
    a: '免费版每天提供 5 次体验额度，支持全部 6 种文案风格与最近 10 条历史记录回看；Pro 月付（¥19/月）与 Pro 年付（¥168/年，折合 ¥14/月）面向日更博主，提供每日无限次生成与无限云端历史记录；如果不习惯按月订阅，可以选择 ¥9.9 / 30 次永久点数包，按次消耗不过期。',
  },
  {
    q: '用 AI 生成的小红书文案直接发会不会“AI 味太重”或被限流？',
    a: '建议把 AI 生成结果当作 80 分初稿，发布前花 1 分钟做三处润色：1）把泛泛的描述替换成你真实的地点、价格或使用天数；2）删掉“全网第一”“绝对有效”等易触发广告法审核的极限词；3）微调一两句符合自己平时说话习惯的口头禅。结合实拍图发布，自然度会高很多。',
  },
  {
    q: '为什么右侧预览里的标题有时会标黄提醒“超过 20 字”？',
    a: '小红书正式发布页对标题字数上限为 20 个字（部分符号算半字）。我们在笔记预览区底部加入了实时标题字数统计，超过 20 字会自动变色提示，方便你复制前顺手删减两三个虚词。',
  },
  {
    q: '种草推荐、探店打卡、教程干货等 6 种风格应该怎么选？',
    a: '推单个产品选「种草推荐」，合集盘点选「好物分享」，线下咖啡馆/餐厅/展览选「探店打卡」，步骤方法与路线攻略选「教程干货」，生活碎片选「日常分享」，复盘考试/减肥/职场成长选「心得体会」。同时可以在“其他要求”点选快捷标签进一步收窄语气。',
  },
  {
    q: '生成过的文案会丢吗？历史记录保存在哪里？',
    a: '每篇生成完成后会自动写入 Supabase 云端数据库，预览卡下方会显示「已存入历史记录」入口，首页底部也会展示最近 3 篇。你可以随时进入「历史记录」页搜索回看、一键复制或二次确认删除。',
  },
  {
    q: '如何把生成好的文案快速复制到小红书 App 发布？',
    a: '点击预览区下方的「复制全文」「复制标题」或「复制正文」按钮即可。我们同时兼容了手机端与非 HTTPS 局域网剪贴板环境，复制后直接切到小红书发布页粘贴并补上实拍图即可。',
  },
  {
    q: '现在收银台的支付会扣真钱吗？支持哪些收款方式？',
    a: '不会扣真钱。当前收银台处于 Waffo Pancake 沙盒测试模式，支持使用示例邮箱（如 demo@example.com）创建测试订单，并分别演练「模拟支付成功」与「模拟支付失败」两种回调结果，方便完整验收商业化流程。',
  },
  {
    q: '手机端打开排版会乱吗？支持深色模式吗？',
    a: '全站针对手机 390px 小屏做了响应式重排，点击生成会自动平滑滚动到预览区，且自动跟随系统的浅色/深色主题切换配色，深夜写稿也不刺眼。',
  },
]

export default function FaqPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }

  return (
    <main className="sub-page content-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="sub-hero reveal">
        <span className="pill-tag">
          <IconBook size={14} />
          使用指南与常见问题
        </span>
        <h1>小红书 AI 文案工具常见问题与爆款结构拆解</h1>
        <p className="sub-lead">
          整理了新手博主和商家在使用小红书文案助手时最常问的 9 个问题，并附上可直接套用的 4 段爆款笔记结构，
          帮你更快写出高点击、高收藏的自然口吻笔记。
        </p>
        <div className="hero-cta-row">
          <Link href="/" className="btn primary inline-btn">
            <IconSparkles size={16} />
            立即免费生成文案
          </Link>
          <Link href="/guides/xiaohongshu-copywriting" className="btn inline-btn">
            阅读完整写作攻略
            <IconArrowRight size={15} />
          </Link>
        </div>
      </header>

      <section className="section-block reveal" style={{ '--d': '80ms' }} aria-labelledby="structure-heading">
        <div className="section-head">
          <h2 id="structure-heading">一篇高互动小红书笔记的标准 4 段结构</h2>
          <p>理解平台阅读习惯，再让 AI 按结构输出，成稿率会大幅提升</p>
        </div>
        <div className="structure-grid">
          {STRUCTURE_BLOCKS.map(block => (
            <article key={block.step} className="structure-card card">
              <span className="structure-num">{block.step}</span>
              <h3>{block.title}</h3>
              <p>{block.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block reveal" style={{ '--d': '140ms' }} aria-labelledby="styles-heading">
        <div className="section-head">
          <h2 id="styles-heading">6 种内置文案风格适用场景速查</h2>
          <p>选对风格标签，AI 会自动切换口吻、节奏与话题方向</p>
        </div>
        <div className="style-guide-grid">
          {STYLES.map(s => (
            <div key={s.name} className="style-guide-item card">
              <span className="sg-emoji" style={{ background: s.tint }} aria-hidden="true">
                {s.emoji}
              </span>
              <div>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-block reveal" style={{ '--d': '200ms' }} aria-labelledby="faq-list-heading">
        <div className="section-head">
          <h2 id="faq-list-heading">常见问题解答（FAQ）</h2>
          <p>覆盖免费额度、去 AI 味、违禁词自查、历史记录与测试支付</p>
        </div>
        <div className="faq-list">
          {FAQS.map((item, idx) => (
            <details key={item.q} className="faq-item card" open={idx < 3}>
              <summary>
                <span className="faq-q-index">Q{idx + 1}</span>
                <span>{item.q}</span>
              </summary>
              <p className="faq-answer">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta-banner card reveal" style={{ '--d': '260ms' }}>
        <div>
          <h2>准备好写下一篇小红书笔记了吗？</h2>
          <p>
            免注册直接免费生成，也可以进一步阅读爆款标题公式实战手册，或查看 Pro 订阅与按次点数包。
          </p>
        </div>
        <div className="cta-banner-actions">
          <Link href="/" className="btn primary inline-btn">
            <IconSparkles size={16} />
            立即免费生成
          </Link>
          <Link href="/pricing" className="btn inline-btn">
            <IconCrown size={16} />
            查看 Pro 套餐
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
