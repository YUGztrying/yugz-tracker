import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'YUGZBOT Activity Tracker',
  description: 'Real-time Kanban dashboard for monitoring YUGZBOT tasks and progress',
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
