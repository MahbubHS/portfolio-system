import { LiquidBackground } from '@/components/liquid-glass/LiquidBackground'
import { GlassCard } from '@/components/liquid-glass/GlassCard'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      <LiquidBackground />

      <div className="max-w-md w-full">
        <GlassCard variant="gradient" blur="xl" className="p-8 space-y-6 text-center">
          <div className="space-y-4">
            <div className="text-8xl font-bold text-gradient">404</div>
            <h2 className="text-3xl font-bold text-white">Page Not Found</h2>
            <p className="text-white/60">
              The page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          <div className="space-y-3">
            <a
              href="/"
              className="block w-full px-6 py-3 bg-gradient-to-r from-accent-blue to-accent-purple rounded-lg font-semibold text-white hover:opacity-90 transition-opacity"
            >
              Go Home
            </a>
            <a
              href="/admin"
              className="block w-full px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg font-semibold text-white transition-colors"
            >
              Admin Dashboard
            </a>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
