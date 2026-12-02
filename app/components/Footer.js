import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <nav className="footer-links" aria-label="页脚导航">
        <Link href="/">AI 文案生成</Link>
        <Link href="/history">历史记录</Link>
        <Link href="/pricing">套餐与定价</Link>
        <Link href="/checkout">测试收银台</Link>
        <Link href="/faq">常见问题 FAQ</Link>
        <Link href="/guides/xiaohongshu-copywriting">小红书写作指南</Link>
      </nav>
      <p className="footer-meta">
        <span>内容由 AI 生成，仅供参考，发布前请自行核对</span>
        {' · '}
        <span>Powered by DeepSeek</span>
      </p>
    </footer>
  )
}
