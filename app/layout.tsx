import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Microsoft Security Blog | Defender, Sentinel, Entra ID, Purview',
  description: 'Expert guides on Microsoft Security solutions: Defender for Endpoint, Office 365, Identity, Cloud Apps, Entra ID, Sentinel SIEM, and Purview data governance.',
  keywords: 'Microsoft Security, Defender, Sentinel, Entra ID, Purview, Identity Protection, Cloud Security',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  )
}
