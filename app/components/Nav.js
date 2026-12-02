'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { IconBook, IconCrown, IconHistory, IconSparkles } from './Icons'

export default function Nav() {
  const pathname = usePathname()
  const isPricing = pathname === '/pricing' || pathname.startsWith('/checkout')
  const isGuide = pathname === '/faq' || pathname.startsWith('/guides')

  return (
    <nav className="site-nav" aria-label="主导航">
      <Link href="/" className={`nav-item${pathname === '/' ? ' active' : ''}`}>
        <IconSparkles size={14} />
        <span>创作</span>
      </Link>
      <Link href="/history" className={`nav-item${pathname === '/history' ? ' active' : ''}`}>
        <IconHistory size={14} />
        <span>历史记录</span>
      </Link>
      <Link href="/pricing" className={`nav-item${isPricing ? ' active' : ''}`}>
        <IconCrown size={14} />
        <span>套餐与升级</span>
      </Link>
      <Link href="/faq" className={`nav-item${isGuide ? ' active' : ''}`}>
        <IconBook size={14} />
        <span>写作指南与 FAQ</span>
      </Link>
    </nav>
  )
}
