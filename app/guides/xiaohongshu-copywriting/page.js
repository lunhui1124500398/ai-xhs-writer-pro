import Link from 'next/link'
import Footer from '../../components/Footer'
import { IconArrowRight, IconBook, IconCheck, IconCrown, IconSparkles } from '../../components/Icons'
import { SITE_NAME, SITE_URL } from '../../lib/site'

export const metadata = {
  title: '小红书文案怎么写？爆款标题公式、种草模板与 AI 去机械味指南',
  description:
    '系统讲解小红书文案写作方法：4 套高点击标题公式、种草/探店/干货 3 类可直接套用的正文模板，以及用 AI 辅助写稿后快速去 AI 味、避免限流的 4 步润色清单。',
  keywords: [
    '小红书文案怎么写',
    '小红书标题公式',
    '小红书种草文案模板',
    '小红书干货文案模板',
    '小红书文案去 AI 味',
  ],
  alternates: { canonical: '/guides/xiaohongshu-copywriting' },
  openGraph: {
    type: 'article',
    title: '小红书文案怎么写？爆款标题公式与种草模板实战指南',
    description:
      '4 套小红书爆款标题公式 + 3 类场景种草/干货模板 + 4 步去 AI 味润色清单，新手照着套就能出稿。',
    url: `${SITE_URL}/guides/xiaohongshu-copywriting`,
  },
}

const HEADLINE_FORMULAS = [
  {
    name: '公式 1：数字量化 + 具体结果',
    pattern: '【数字】+【时间/成本】+【可验证结果或清单】',
    why: '具体数字能降低读者的理解成本，迅速建立可信度，特别适合干货清单和预算攻略。',
    examples: [
      '花 500 块改造 12 平出租屋｜6 件租房幸福感小物',
      '二战考研上岸复盘｜每天 8 小时的真实时间表',
    ],
  },
  {
    name: '公式 2：精准人群 + 痛点直击',
    pattern: '【特定人群】+【避雷/别再做某事】+【替代方案】',
    why: '先叫出目标读者的身份（学生党、大干皮、独居女生、露营新手），平台算法和用户都能一秒识别相关性。',
    examples: [
      '大干皮换季别乱跟风！这 3 支百元面霜亲测不卡粉',
      '新手第一次露营别买贵装备！这份平价清单直接抄',
    ],
  },
  {
    name: '公式 3：反常识对比 + 真实体验',
    pattern: '【打破常规认知】+【真实踩坑或意外惊喜】',
    why: '制造轻微的认知反差，比千篇一律的“超级好用”更容易吸引读者点进来看完原因。',
    examples: [
      '藏在老小区里的咖啡店，大家冲着拿铁来却全被桂花手冲圈粉',
      '跑了 30 天步才明白：配速慢下来，反而更容易坚持',
    ],
  },
  {
    name: '公式 4：高收藏价值词 + 场景合集',
    pattern: '【建议收藏/吐血整理】+【完整场景解决方案】',
    why: '直接提示这篇内容“以后用得上”，有效拉高收藏率与二次回访。',
    examples: [
      '建议收藏！三天两晚苏州小众漫游路线与交通预算',
      '打工人带饭一周不重样｜15 分钟快手菜备菜清单',
    ],
  },
]

const TEMPLATES = [
  {
    tag: '好物种草模板',
    scene: '适合美妆、家居小物、数码配件、零食饮品单品推荐',
    skeleton: `【标题】精准人群 + 使用痛点 + 惊艳结果（控制在 20 字内）

【开头】先讲一个真实困扰场景（如：以前买同类产品总踩什么雷）。
【核心体验】写出 2–3 个看得见的细节（质地、味道、尺寸、续航或真实使用天数）。
【适用与拔草】补一句“谁适合入、谁可以先观望”，反而更显真实可信。
【收尾互动】问一句读者的偏好或同类推荐。
#精准品类词 #场景词 #人群标签`,
  },
  {
    tag: '探店打卡模板',
    scene: '适合咖啡店、餐厅、市集、小众书店与周末去处',
    skeleton: `【标题】地点特征 + 核心亮点 + 人均/氛围关键词

【入店第一印象】位置好不好找、环境安静还是热闹、适合独处还是聚会。
【必点与实测】挑 2–3 道招牌单品描述具体口感，顺带提一下价格区间。
【实用攻略】营业时间、要不要排队、几点去光线最好拍、交通停车提示。
【收尾互动】邀请同城读者在评论区补充宝藏小店。
#城市探店 #宝藏咖啡店 #周末去哪儿`,
  },
  {
    tag: '教程干货模板',
    scene: '适合学习复盘、软件效率、露营旅行攻略、租房整理',
    skeleton: `【标题】痛点 + 步骤数/方法数 + 收藏提示

【结论先行】一句话讲清这篇干货能帮你省下什么时间或避开什么坑。
📌 Step 1：核心动作 + 容易忽略的细节
📌 Step 2：实操标准 + 具体例子
📌 Step 3：常见误区提醒
【行动鼓励】建议读者先挑其中一条今天试一下，欢迎评论区打卡交流。
#干货分享 #保姆级教程 #自我提升`,
  },
]

const DE_AI_CHECKLIST = [
  {
    title: '补进至少 2 个“只有你经历过”的真实细节',
    desc: '把 AI 写出的“口感绵密、环境舒适”换成“下午两点靠窗位晒太阳刚好、人均 38 元、冰博客奶盖微咸不腻”。具体数字和感官细节最能消除机器味。',
  },
  {
    title: '删掉夸张极限词与广告法敏感词',
    desc: '发布前扫一眼全文，把“全网最好”“百分百有效”“国家级”“第一名”改成“我今年用下来最顺手的”“对我这种干皮比较友好”。',
  },
  {
    title: '把长段落拆成 1–3 行短句',
    desc: 'AI 有时会写出 4–5 行的工整长段。手机端阅读需要呼吸感，把每段拆短、重要词单独成句，并控制 emoji 在每段 1 个左右，避免整屏堆满符号。',
  },
  {
    title: '精选 3–5 个垂直标签，少塞无关热词',
    desc: '优先放“具体赛道 + 细分场景”的标签（如 #出租屋改造 #独居生活），比塞满 10 个大而空的热门标签更容易把笔记推给精准人群。',
  },
]

const GUIDE_FAQS = [
  {
    q: '小红书文案一般写多少字效果比较好？',
    a: '常见图文笔记建议正文控制在 200–450 字之间：种草和探店偏轻量（200–350 字即可讲清亮点），干货教程和复盘攻略可以写到 400–600 字但必须分点编号，保证手机屏一眼扫得完。',
  },
  {
    q: '标题超过 20 字会被截断吗？',
    a: '会。小红书发布端标题上限是 20 字，且首页双列瀑布流卡片通常只展示前 16–20 字。核心卖点和关键词一定要放在前 12 个字以内。',
  },
  {
    q: '用 AI 生成后怎么保持账号人设统一？',
    a: '每次在小红书文案助手的“其他要求”栏里固定填入你的口吻偏好（例如“像闺蜜聊天、加上价格信息、不要太夸张”），成稿后再保留自己的固定开场白或收尾提问，就能维持一致的账号风格。',
  },
  {
    q: '发完笔记阅读量只有一两百，优先检查哪里？',
    a: '先看首图清晰度和标题点击意愿（决定有没有人点进来），再看正文前 3 句和违禁词（决定停不停留、有没有被系统降权）。可以用工具多生成 2 个不同角度的标题做对比。',
  },
]

export default function XiaohongshuCopywritingGuidePage() {
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: '小红书文案怎么写？爆款标题公式、种草模板与 AI 去机械味指南',
    description: metadata.description,
    author: { '@type': 'Organization', name: SITE_NAME },
    publisher: { '@type': 'Organization', name: SITE_NAME },
    mainEntityOfPage: `${SITE_URL}/guides/xiaohongshu-copywriting`,
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GUIDE_FAQS.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <main className="sub-page content-page guide-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <nav className="breadcrumb reveal" aria-label="面包屑导航">
        <Link href="/">首页</Link>
        <span aria-hidden="true">/</span>
        <Link href="/faq">写作指南与 FAQ</Link>
        <span aria-hidden="true">/</span>
        <span>小红书文案实战指南</span>
      </nav>

      <header className="sub-hero reveal" style={{ '--d': '40ms' }}>
        <span className="pill-tag">
          <IconBook size={14} />
          实操教程 · 干货模板
        </span>
        <h1>小红书文案怎么写？从爆款标题公式到 AI 辅助起稿实战指南</h1>
        <p className="sub-lead">
          很多笔记内容扎实却没人点开，常见卡点集中在标题缺乏钩子、正文段落过长以及用 AI 起稿后忘了补真实细节。
          这篇指南把标题公式、三类万能种草/干货模板和去 AI 味检查清单一次讲透。
        </p>
        <div className="hero-cta-row">
          <Link href="/" className="btn primary inline-btn">
            <IconSparkles size={16} />
            用 AI 立即套用生成
          </Link>
          <Link href="/pricing" className="btn inline-btn">
            <IconCrown size={16} />
            查看 Pro 无限创作套餐
          </Link>
        </div>
      </header>

      <section className="section-block reveal" style={{ '--d': '100ms' }} aria-labelledby="h2-formulas">
        <div className="section-head">
          <h2 id="h2-formulas">一、4 套经过验证的小红书爆款标题公式</h2>
          <p>标题负责赢下发现页 1 秒停留，尽量把核心信息压在 20 字以内</p>
        </div>
        <div className="formula-grid">
          {HEADLINE_FORMULAS.map(item => (
            <article key={item.name} className="formula-card card">
              <h3>{item.name}</h3>
              <p className="formula-pattern">{item.pattern}</p>
              <p className="formula-why">{item.why}</p>
              <ul className="formula-examples">
                {item.examples.map(ex => (
                  <li key={ex}>示例：{ex}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block reveal" style={{ '--d': '160ms' }} aria-labelledby="h2-templates">
        <div className="section-head">
          <h2 id="h2-templates">二、3 类高频场景种草与干货文案模板</h2>
          <p>写之前先定结构，你也可以直接把关键信息填进首页表单，让 AI 按这套骨架出初稿</p>
        </div>
        <div className="template-list">
          {TEMPLATES.map(tpl => (
            <article key={tpl.tag} className="template-card card">
              <div className="template-head">
                <span className="plan-badge hot">{tpl.tag}</span>
                <p>{tpl.scene}</p>
              </div>
              <pre className="template-code">{tpl.skeleton}</pre>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block reveal" style={{ '--d': '220ms' }} aria-labelledby="h2-deai">
        <div className="section-head">
          <h2 id="h2-deai">三、用 AI 写小红书怎么去除“AI 味”并降低限流风险？</h2>
          <p>花 60 秒过一遍下面 4 步，把 AI 初稿变成有温度的真人分享</p>
        </div>
        <div className="checklist-grid">
          {DE_AI_CHECKLIST.map((item, idx) => (
            <article key={item.title} className="checklist-card card">
              <span className="check-badge">
                <IconCheck size={14} strokeWidth={3} />
                第 {idx + 1} 步
              </span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block reveal" style={{ '--d': '260ms' }} aria-labelledby="h2-guide-faq">
        <div className="section-head">
          <h2 id="h2-guide-faq">四、小红书文案写作常见问题</h2>
          <p>关于字数、标签与账号口吻的高频疑问</p>
        </div>
        <div className="faq-list">
          {GUIDE_FAQS.map((item, idx) => (
            <details key={item.q} className="faq-item card" open={idx < 2}>
              <summary>
                <span className="faq-q-index">Q{idx + 1}</span>
                <span>{item.q}</span>
              </summary>
              <p className="faq-answer">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta-banner card reveal" style={{ '--d': '300ms' }}>
        <div>
          <h2>把这套公式直接交给 AI，30 秒写出你的下一篇笔记</h2>
          <p>
            首页支持 6 种小红书风格与快捷要求标签，自动配好标题、emoji 与话题并存入云端历史记录。
          </p>
        </div>
        <div className="cta-banner-actions">
          <Link href="/" className="btn primary inline-btn">
            <IconSparkles size={16} />
            立即免费生成文案
          </Link>
          <Link href="/faq" className="btn inline-btn">
            查看更多 FAQ
            <IconArrowRight size={15} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
