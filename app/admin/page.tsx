'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/liquid-glass/GlassCard'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    projects: 0,
    blogPosts: 0,
    skills: 0,
    files: 0,
  })

  useEffect(() => {
    // Fetch stats
    const fetchStats = async () => {
      try {
        const [projects, blog, skills, files] = await Promise.all([
          fetch('/api/projects').then(r => r.json()),
          fetch('/api/blog').then(r => r.json()).catch(() => ({ posts: [] })),
          fetch('/api/skills').then(r => r.json()).catch(() => ({ skills: [] })),
          fetch('/api/files').then(r => r.json()).catch(() => ({ files: [] })),
        ])

        setStats({
          projects: projects.projects?.length || 0,
          blogPosts: blog.posts?.length || 0,
          skills: skills.skills?.length || 0,
          files: files.files?.length || 0,
        })
      } catch (error) {
        console.error('Failed to fetch stats:', error)
      }
    }

    fetchStats()
  }, [])

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-4xl font-bold text-white">Welcome Back!</h1>
        <p className="text-white/60">Here's an overview of your portfolio system</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Projects"
          value={stats.projects}
          color="text-accent-blue"
          delay={0.1}
        />
        <StatCard
          title="Blog Posts"
          value={stats.blogPosts}
          color="text-accent-purple"
          delay={0.2}
        />
        <StatCard
          title="Skills"
          value={stats.skills}
          color="text-accent-cyan"
          delay={0.3}
        />
        <StatCard
          title="Files"
          value={stats.files}
          color="text-accent-pink"
          delay={0.4}
        />
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ActionCard
            title="New Project"
            description="Create a new portfolio project"
            href="/admin/projects/new"
            icon="📁"
          />
          <ActionCard
            title="Write Post"
            description="Publish a new blog article"
            href="/admin/blog/new"
            icon="✍️"
          />
          <ActionCard
            title="Upload Files"
            description="Add media to your library"
            href="/admin/files"
            icon="📤"
          />
          <ActionCard
            title="Manage Skills"
            description="Update your technical skills"
            href="/admin/skills"
            icon="⚡"
          />
          <ActionCard
            title="View Analytics"
            description="Check site performance"
            href="/admin/analytics"
            icon="📊"
          />
          <ActionCard
            title="Settings"
            description="Configure system settings"
            href="/admin/settings"
            icon="⚙️"
          />
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h2 className="text-2xl font-bold text-white mb-6">Recent Activity</h2>
        <GlassCard variant="bordered" blur="md" className="p-6">
          <p className="text-white/60 text-center py-8">
            Activity logs will appear here
          </p>
        </GlassCard>
      </motion.div>
    </div>
  )
}

function StatCard({
  title,
  value,
  color,
  delay,
}: {
  title: string
  value: number
  color: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <GlassCard variant="gradient" blur="lg" className="p-6 space-y-2">
        <p className="text-sm text-white/60">{title}</p>
        <p className={`text-4xl font-bold ${color}`}>{value}</p>
      </GlassCard>
    </motion.div>
  )
}

function ActionCard({
  title,
  description,
  href,
  icon,
}: {
  title: string
  description: string
  href: string
  icon: string
}) {
  return (
    <a href={href}>
      <GlassCard
        variant="bordered"
        blur="md"
        className="p-6 space-y-3 h-full cursor-pointer hover:border-accent-blue/50 transition-colors"
      >
        <div className="text-3xl">{icon}</div>
        <div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="text-sm text-white/60">{description}</p>
        </div>
      </GlassCard>
    </a>
  )
}
