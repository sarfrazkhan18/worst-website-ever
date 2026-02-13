import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '🔴 THE WORST WEBSITE EVER CREATED 🔴',
  description: 'A hilariously unusable, visually cursed website',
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
