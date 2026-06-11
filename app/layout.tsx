import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'HomiResearcher — Multi-agent research, on autopilot',
  description:
    'Type one question. Get a sourced, verified, synthesized research report — automatically. Built with parallel AI agents, adversarial conflict detection, and real-time reasoning traces.',
  openGraph: {
    title: 'HomiResearcher',
    description: 'Multi-agent autonomous research. Type one question, get a full report.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-canvas text-ink font-sans">{children}</body>
    </html>
  )
}
