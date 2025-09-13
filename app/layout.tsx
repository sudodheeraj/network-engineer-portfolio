import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import Navigation from '@/components/Navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Alex Chen - Network Engineer & Cybersecurity Specialist',
  description: 'Professional portfolio of Alex Chen, a Network Engineer with extensive cybersecurity experience. Explore my certifications, projects, and professional journey.',
  keywords: 'Network Engineer, Cybersecurity, CCNA, CISSP, Network Security, IT Professional',
  authors: [{ name: 'Alex Chen' }],
  openGraph: {
    title: 'Alex Chen - Network Engineer & Cybersecurity Specialist',
    description: 'Professional portfolio showcasing network engineering and cybersecurity expertise',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <Navigation />
          <main className="min-h-screen bg-gray-50 dark:bg-dark-900 transition-colors duration-300">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
