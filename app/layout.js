import './globals.css'
import Nav from './components/Nav'
import Analytics from './components/Analytics'
import { DEFAULT_KEYWORDS, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from './lib/site'

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim()
const baiduVerification = process.env.NEXT_PUBLIC_BAIDU_VERIFICATION?.trim()

const verification = {}
if (gscVerification) verification.google = gscVerification
if (baiduVerification) {
  verification.other = { 'baidu-site-verification': baiduVerification }
}

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s｜${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: DEFAULT_KEYWORDS,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(Object.keys(verification).length > 0 ? { verification } : {}),
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fff6f3' },
    { media: '(prefers-color-scheme: dark)', color: '#130e10' },
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="bg" aria-hidden="true">
          <span className="blob b1" />
          <span className="blob b2" />
          <span className="blob b3" />
          <span className="blob b4" />
          <span className="bg-dots" />
        </div>
        <Nav />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
