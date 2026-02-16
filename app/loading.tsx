import { LiquidBackground } from '@/components/liquid-glass/LiquidBackground'

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <LiquidBackground />

      <div className="relative z-10 text-center space-y-8">
        {/* Animated Loading Spinner */}
        <div className="relative">
          <div className="w-32 h-32 mx-auto">
            <div className="absolute inset-0 rounded-full border-4 border-white/10"></div>
            <div className="absolute inset-0 rounded-full border-4 border-t-accent-blue border-r-accent-purple border-b-accent-cyan border-l-accent-pink animate-spin"></div>
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 backdrop-blur-sm"></div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-gradient">Loading</h2>
          <p className="text-white/60">Please wait...</p>
        </div>

        {/* Pulsing Dots */}
        <div className="flex items-center justify-center gap-2">
          <div className="w-3 h-3 rounded-full bg-accent-blue animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-3 h-3 rounded-full bg-accent-purple animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-3 h-3 rounded-full bg-accent-cyan animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  )
}
