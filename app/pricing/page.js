import Link from 'next/link'
import Footer from '../components/Footer'
import { IconArrowRight, IconCheck, IconCrown, IconShield, IconSparkles } from '../components/Icons'
import { COMPARISON_ROWS, CREDIT_PACK, PLANS, PRICING_REASONS } from '../lib/plans'
import { SITE_URL } from '../lib/site'

export const metadata = {
  title: '套餐与定价｜免费版、Pro 订阅与按次点数包',
  description:
    '查看小红书文案助手的商业化套餐与权益对比：免费体验每日 5 次，Pro 月付 ¥19/月、年付 ¥168/年（折合 ¥14/月），另提供 ¥9.9/30 次永久点数包，支持沙盒测试支付。',
  alternates: { canonical: '/pricing' },
  openGraph: {
    title: '套餐与定价｜小红书文案助手',
    description:
      'Freemium 免费体验 + Pro 订阅 + 按次点数包混合方案，透明展示每个档位权益与定价依据。',
    url: `${SITE_URL}/pricing`,
  },
}

export default function PricingPage() {
  return (
    <main className="sub-page">
      <header className="sub-hero reveal">
        <span className="pill-tag">
          <IconCrown size={14} />
          透明定价 · 无隐藏扣费
        </span>
        <h1>选择适合你创作节奏的套餐</h1>
        <p className="sub-lead">
          面向个人小红书博主、兼职起号创作者与本地探店商家：采用 <strong>Freemium 免费体验 + 订阅/点数混合模式</strong>，
          先免注册免费写稿，高频创作再升级 Pro 或按需补充点数。
        </p>
      </header>

      <section className="biz-summary card reveal" style={{ '--d': '80ms' }} aria-labelledby="biz-model-heading">
        <div className="biz-summary-grid">
          <div>
            <h2 id="biz-model-heading">产品定位与付费价值</h2>
            <p>
              写一篇高互动小红书笔记通常要花 30–60 分钟想标题、理结构、配 emoji 和查话题标签。
              小红书文案助手把“找灵感 → 出 20 字内吸睛标题 → 排分段正文 → 存云端历史复用”压缩到 30 秒内完成，
              帮创作者稳定保持更新频率。
            </p>
          </div>
          <div className="biz-pills">
            <div className="biz-pill">
              <span>收费模式</span>
              <strong>订阅制 + 点数包组合</strong>
            </div>
            <div className="biz-pill">
              <span>转化路径</span>
              <strong>Freemium 免费试用转化</strong>
            </div>
            <div className="biz-pill">
              <span>收款方案</span>
              <strong>Waffo Pancake（测试模式已通）</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="pricing-grid reveal" style={{ '--d': '140ms' }} aria-label="主要套餐档位">
        {PLANS.map(plan => (
          <article key={plan.id} className={`plan-card card${plan.highlight ? ' featured' : ''}`}>
            <div className="plan-top">
              <span className={`plan-badge${plan.highlight ? ' hot' : ''}`}>{plan.badge}</span>
              <h2>{plan.name}</h2>
              <p className="plan-summary">{plan.summary}</p>
            </div>

            <div className="plan-price">
              <span className="price-num">{plan.priceText}</span>
              <span className="price-unit">{plan.unit}</span>
            </div>
            <p className="plan-subprice">{plan.subPrice}</p>

            <div className="plan-audience">
              <strong>适合人群：</strong>
              {plan.audience}
            </div>

            <ul className="plan-features">
              {plan.features.map(item => (
                <li key={item}>
                  <IconCheck size={15} strokeWidth={2.8} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href={plan.ctaHref}
              className={`plan-cta${plan.highlight ? ' primary' : ''}`}
            >
              {plan.highlight ? <IconCrown size={16} /> : <IconSparkles size={16} />}
              {plan.ctaLabel}
            </Link>
          </article>
        ))}
      </section>

      <section className="credits-card card reveal" style={{ '--d': '200ms' }} aria-labelledby="credits-heading">
        <div className="credits-left">
          <span className="plan-badge">{CREDIT_PACK.badge}</span>
          <h2 id="credits-heading">
            {CREDIT_PACK.name}
            <span className="credits-price">
              {CREDIT_PACK.priceText}
              <small>{CREDIT_PACK.unit}</small>
            </span>
          </h2>
          <p className="credits-desc">{CREDIT_PACK.summary}</p>
          <p className="credits-audience">
            <strong>适合人群：</strong>
            {CREDIT_PACK.audience}（{CREDIT_PACK.subPrice}）
          </p>
        </div>
        <div className="credits-right">
          <ul className="plan-features compact">
            {CREDIT_PACK.features.map(item => (
              <li key={item}>
                <IconCheck size={15} strokeWidth={2.8} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link href={CREDIT_PACK.ctaHref} className="plan-cta primary">
            {CREDIT_PACK.ctaLabel}
            <IconArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="section-block reveal" style={{ '--d': '240ms' }} aria-labelledby="compare-heading">
        <div className="section-head">
          <h2 id="compare-heading">完整权益对比表</h2>
          <p>一眼看清各档位差异，按自己的月均更新量挑选最划算的方案</p>
        </div>
        <div className="table-wrap card">
          <table className="compare-table">
            <thead>
              <tr>
                <th>功能权益</th>
                <th>免费版</th>
                <th className="col-hot">Pro 月付</th>
                <th>Pro 年付</th>
                <th>30 次点数包</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map(row => (
                <tr key={row.feature}>
                  <td className="col-feature">{row.feature}</td>
                  <td>{row.free}</td>
                  <td className="col-hot">{row.monthly}</td>
                  <td>{row.yearly}</td>
                  <td>{row.credits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-block reveal" style={{ '--d': '280ms' }} aria-labelledby="rationale-heading">
        <div className="section-head">
          <h2 id="rationale-heading">为什么这样定价？</h2>
          <p>结合单篇 AI 推理成本、用户更新频次和同类中文工具价格带制定</p>
        </div>
        <div className="reason-grid">
          {PRICING_REASONS.map(reason => (
            <article key={reason.title} className="reason-card card">
              <h3>{reason.title}</h3>
              <p>{reason.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sandbox-note card reveal" style={{ '--d': '320ms' }}>
        <div className="sandbox-note-icon">
          <IconShield size={22} />
        </div>
        <div>
          <h3>测试支付与正式收款说明</h3>
          <p>
            当前收银台运行在 <strong>Waffo Pancake 沙盒测试模式</strong>：点击任意套餐即可创建真实格式的测试订单、
            体验「模拟支付成功 / 模拟支付失败」两条分支并即时解锁 Pro 状态，全程不扣真实资金。
            正式上线收款时，只需在服务端环境变量填入 Waffo Pancake 的 Merchant ID、Private Key 与 Webhook Secret 即可无缝切换。
          </p>
          <div className="sandbox-actions">
            <Link href="/checkout?plan=pro-monthly" className="btn primary inline-btn">
              立即体验测试支付流程
            </Link>
            <Link href="/faq" className="btn inline-btn">
              查看常见问题 FAQ
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
