'use client'

import { ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

export default function AdminLayout({ children }: { children: ReactNode }) {
  const router = useRouter()

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Navigation */}
      <nav className="bg-dark-800/50 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <h1 className="text-xl font-bold text-gradient">Admin Dashboard</h1>
              <div className="flex gap-4">
                <NavLink href="/admin">Overview</NavLink>
                <NavLink href="/admin/projects">Projects</NavLink>
                <NavLink href="/admin/blog">Blog</NavLink>
                <NavLink href="/admin/skills">Skills</NavLink>
                <NavLink href="/admin/files">Files</NavLink>
                <NavLink href="/admin/settings">Settings</NavLink>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push('/')}
                className="text-sm text-white/60 hover:text-white/80 transition-colors"
              >
                View Site →
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  )
}

function NavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="text-sm text-white/60 hover:text-white transition-colors"
    >
      {children}
    </a>
  )
}
