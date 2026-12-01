import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import { AuthProvider } from '@/context/AuthContext'
import { LanguageProvider } from '@/context/LanguageContext'
import { CountryProvider } from '@/context/CountryContext'
import { ThemeProvider } from '@/context/ThemeContext'
import CountrySelectorModal from '@/components/layout/CountrySelectorModal'
import ReferEarnModal from '@/components/layout/ReferEarnModal'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'KS Hub by Karya Saarthi | Empowering Your Next Big Step',
  description:
    'KS Hub is a premier digital knowledge marketplace project created by Karya Saarthi. Discover, purchase, sell, and share academic theses, software repositories, research papers, and UI kits.',
  keywords: ['KS Hub', 'Karya Saarthi', 'digital marketplace', 'academic projects', 'research papers', 'software projects'],
  icons: {
    icon: [
      { url: '/favicon.ico?v=ks_hub_v6' },
      { url: '/favicon-32x32.png?v=ks_hub_v6', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png?v=ks_hub_v6', sizes: '16x16', type: 'image/png' },
      { url: '/icon.png?v=ks_hub_v6', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico?v=ks_hub_v6',
    apple: '/apple-touch-icon.png?v=ks_hub_v6',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico?v=ks_hub_v6" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=ks_hub_v6" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=ks_hub_v6" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=ks_hub_v6" />
        <link rel="shortcut icon" href="/favicon.ico?v=ks_hub_v6" />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 dark:bg-[#070D19] dark:text-slate-100 overflow-x-clip transition-colors duration-300">
        <ThemeProvider>
          <AuthProvider>
            <LanguageProvider>
              <CountryProvider>
                <Header />
                <main className="flex-1 bg-grid">{children}</main>
                <Footer />
                <FloatingActions />
                <CountrySelectorModal />
                <ReferEarnModal />
              </CountryProvider>
            </LanguageProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
