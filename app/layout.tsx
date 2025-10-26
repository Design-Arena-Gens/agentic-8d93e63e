import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'QX-Server-Engine | AI Trading Signal Platform',
  description: 'Real-time AI-powered trading signals for 100+ assets across all timeframes',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
