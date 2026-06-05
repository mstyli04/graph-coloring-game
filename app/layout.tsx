// app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Chromatic — Graph Coloring Puzzles',
  description: 'Color graphs so no two adjacent nodes share a color. 15 hand-crafted levels exploring the mathematics of chromatic numbers and the 4-color theorem.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className} style={{ backgroundColor: '#0f172a', color: 'white', minHeight: '100vh' }}>
        {children}
      </body>
    </html>
  )
}
