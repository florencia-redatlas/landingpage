import type { Metadata } from 'next'
import { Nunito_Sans } from 'next/font/google'
import { Providers } from '@/components/Providers'
import './globals.css'

const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-nunito-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'RED Atlas — Puerto Rico Real Estate',
  description: 'More Properties. More Data. More Confidence. More Insight.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={nunitoSans.variable}>
      <body style={{ margin: 0, padding: 0, fontFamily: 'var(--font-nunito-sans)' }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
