'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { ReactNode, useState } from 'react'
import { cn } from '@/lib/utils'

interface GlassCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode
  variant?: 'default' | 'gradient' | 'bordered'
  blur?: 'sm' | 'md' | 'lg' | 'xl'
  glow?: boolean
  interactive?: boolean
}

export const GlassCard = ({
  children,
  variant = 'default',
  blur = 'md',
  glow = false,
  interactive = true,
  className,
  ...props
}: GlassCardProps) => {
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return
    
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    const id = Date.now()
    setRipples(prev => [...prev, { x, y, id }])
    
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== id))
    }, 1000)
  }

  const blurClasses = {
    sm: 'backdrop-blur-sm',
    md: 'backdrop-blur-md',
    lg: 'backdrop-blur-lg',
    xl: 'backdrop-blur-xl',
  }

  const variantClasses = {
    default: 'bg-white/5',
    gradient: 'bg-gradient-to-br from-white/10 to-white/5',
    bordered: 'bg-white/5 border border-white/10',
  }

  return (
    <motion.div
      className={cn(
        'relative overflow-hidden rounded-2xl',
        blurClasses[blur],
        variantClasses[variant],
        'shadow-glass',
        glow && 'shadow-neon-blue',
        interactive && 'transition-all duration-300 hover:bg-white/10 hover:shadow-glass-lg',
        className
      )}
      whileHover={interactive ? { scale: 1.02, y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onMouseMove={handleMouseMove}
      {...props}
    >
      {/* Inner glow */}
      <div className="absolute inset-0 rounded-2xl shadow-inner-glass" />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-50" />
      
      {/* Ripple effects */}
      {ripples.map(ripple => (
        <motion.div
          key={ripple.id}
          className="absolute rounded-full bg-white/20 pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 20,
            height: 20,
            marginLeft: -10,
            marginTop: -10,
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      ))}
      
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
