import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Xiaomi NFT Verse',
  description: 'Discover and collect iconic Xiaomi device NFTs',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-xmi-dark min-h-screen">
        {children}
      </body>
    </html>
  )
}
