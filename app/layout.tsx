import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'دور البعثات الدبلوماسية والقنصلية في الحماية الدبلوماسية',
  description: 'بحث علمي حول دور البعثات الدبلوماسية والقنصلية في أعمال الحماية الدبلوماسية',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  )
}
