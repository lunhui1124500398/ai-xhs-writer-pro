import { Suspense } from 'react'
import CheckoutClient from './CheckoutClient'
import Footer from '../components/Footer'
import { SITE_URL } from '../lib/site'

export const metadata = {
  title: '沙盒测试收银台｜Waffo Pancake 支付流程体验',
  description:
    '体验小红书文案助手的模拟支付闭环：选择 Pro 月付、年付或 30 次点数包，创建测试订单并演练支付成功与支付失败分支，零真实扣款。',
  alternates: { canonical: '/checkout' },
  openGraph: {
    title: '沙盒测试收银台｜小红书文案助手',
    description: '模拟 Waffo Pancake 全球收款沙盒支付流程，支持成功与失败双分支测试。',
    url: `${SITE_URL}/checkout`,
  },
}

export default function CheckoutPage() {
  return (
    <main className="sub-page checkout-page">
      <Suspense
        fallback={
          <section className="card checkout-loading">
            <p>正在加载测试收银台…</p>
          </section>
        }
      >
        <CheckoutClient />
      </Suspense>
      <Footer />
    </main>
  )
}
