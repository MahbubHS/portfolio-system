'use client'

import { useEffect } from 'react'
import { GlassCard } from '@/components/liquid-glass/GlassCard'
import { LiquidBackground } from '@/components/liquid-glass/LiquidBackground'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log error to error reporting service
    console.error('Application error:', error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      <LiquidBackground />

      <div className="max-w-md w-full">
        <GlassCard variant="gradient" blur="xl" className="p-8 space-y-6 text-center">
          <div className="space-y-4">
            <div className="text-6xl">⚠️</div>
            <h2 className="text-3xl font-bold text-gradient">
              Something went wrong!
            </h2>
            <p className="text-white/60">
              An unexpected error occurred. Please try again or contact support if the problem persists.
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => reset()}
              className="w-full px-6 py-3 bg-gradient-to-r from-accent-blue to-accent-purple rounded-lg font-semibold text-white hover:opacity-90 transition-opacity"
            >
              Try Again
            </button>
            <button
              onClick={() => window.location.href = '/'}
              className="w-full px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg font-semibold text-white transition-colors"
            >
              Go Home
            </button>
          </div>

          {process.env.NODE_ENV === 'development' && (
            <details className="text-left mt-6">
              <summary className="text-sm text-white/40 cursor-pointer hover:text-white/60">
                Error Details (Development Only)
              </summary>
              <pre className="mt-4 p-4 bg-black/30 rounded-lg text-xs text-red-300 overflow-auto">
                {error.message}
              </pre>
            </details>
          )}
        </GlassCard>
      </div>
    </div>
  )
}
