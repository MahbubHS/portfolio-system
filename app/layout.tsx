import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MD Mahbub Hasan Shad | Software Engineer',
  description: 'Full-stack software engineer specializing in scalable architecture, security, and premium UI/UX design',
  keywords: ['software engineer', 'full stack developer', 'web development', 'Next.js', 'React', 'TypeScript'],
  authors: [{ name: 'MD Mahbub Hasan Shad' }],
  openGraph: {
    title: 'MD Mahbub Hasan Shad | Software Engineer',
    description: 'Full-stack software engineer specializing in scalable architecture',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-dark-900 text-white antialiased`}>
        {children}
      </body>
    </html>
  )
}
