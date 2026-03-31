import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' })

export const metadata: Metadata = {
  title: 'Worldex | Verified Human DeFi',
  description: 'Identity-verified DeFi super-app for World Chain. Earn yield, mint Euro-backed stablecoins, and access institutional arbitrage exclusively for verified humans.',
  manifest: '/manifest.json',
  themeColor: '#0e0e0e',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} bg-[#0e0e0e] text-white antialiased`}>
        {children}
      </body>
    </html>
  )
}
