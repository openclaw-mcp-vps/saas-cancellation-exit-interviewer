import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ExitIQ — Automated Exit Interviews for SaaS Cancellations',
  description: 'Trigger smart exit surveys when users cancel, analyze churn patterns with AI, and get actionable retention insights and win-back suggestions.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f3814a1a-581a-4681-98f1-6f9710d3f3c7"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
