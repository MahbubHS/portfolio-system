import { NextRequest } from 'next/server'

// Rate Limiting Storage (In-memory for development, use Redis in production)
interface RateLimitStore {
  [key: string]: {
    count: number
    resetTime: number
  }
}

const rateLimitStore: RateLimitStore = {}

export interface RateLimitConfig {
  maxRequests: number
  windowMs: number
}

export const rateLimit = (config: RateLimitConfig) => {
  return (identifier: string): boolean => {
    const now = Date.now()
    const limit = rateLimitStore[identifier]

    if (!limit || now > limit.resetTime) {
      rateLimitStore[identifier] = {
        count: 1,
        resetTime: now + config.windowMs,
      }
      return true
    }

    if (limit.count >= config.maxRequests) {
      return false
    }

    limit.count++
    return true
  }
}

// Login Attempt Tracking
interface LoginAttempt {
  count: number
  lockoutUntil: number | null
}

const loginAttempts: Map<string, LoginAttempt> = new Map()

export const trackLoginAttempt = (identifier: string): { 
  allowed: boolean
  remainingAttempts: number
  lockoutTime?: number
} => {
  const maxAttempts = parseInt(process.env.MAX_LOGIN_ATTEMPTS || '5', 10)
  const lockoutDuration = parseInt(process.env.LOCKOUT_DURATION || '900000', 10) // 15 minutes

  const now = Date.now()
  const attempt = loginAttempts.get(identifier)

  if (!attempt) {
    loginAttempts.set(identifier, { count: 1, lockoutUntil: null })
    return { allowed: true, remainingAttempts: maxAttempts - 1 }
  }

  if (attempt.lockoutUntil && now < attempt.lockoutUntil) {
    return {
      allowed: false,
      remainingAttempts: 0,
      lockoutTime: attempt.lockoutUntil,
    }
  }

  if (attempt.lockoutUntil && now >= attempt.lockoutUntil) {
    attempt.count = 1
    attempt.lockoutUntil = null
    return { allowed: true, remainingAttempts: maxAttempts - 1 }
  }

  attempt.count++

  if (attempt.count >= maxAttempts) {
    attempt.lockoutUntil = now + lockoutDuration
    return {
      allowed: false,
      remainingAttempts: 0,
      lockoutTime: attempt.lockoutUntil,
    }
  }

  return {
    allowed: true,
    remainingAttempts: maxAttempts - attempt.count,
  }
}

export const resetLoginAttempts = (identifier: string): void => {
  loginAttempts.delete(identifier)
}

// Input Sanitization
export const sanitizeFilename = (filename: string): string => {
  return filename
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_{2,}/g, '_')
    .toLowerCase()
}

export const validateFileType = (mimeType: string): boolean => {
  const allowedTypes = (process.env.ALLOWED_FILE_TYPES || '').split(',')
  return allowedTypes.includes(mimeType)
}

export const validateFileSize = (size: number): boolean => {
  const maxSize = parseInt(process.env.MAX_FILE_SIZE || '10485760', 10) // 10MB
  return size <= maxSize
}

// CSRF Token Generation
export const generateCSRFToken = (): string => {
  const array = new Uint8Array(32)
  crypto.getRandomValues(array)
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('')
}

// IP Address Extraction
export const getClientIp = (request: NextRequest): string => {
  const forwardedFor = request.headers.get('x-forwarded-for')
  const realIp = request.headers.get('x-real-ip')
  
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim()
  }
  
  if (realIp) {
    return realIp
  }
  
  return 'unknown'
}

// User Agent Extraction
export const getUserAgent = (request: NextRequest): string => {
  return request.headers.get('user-agent') || 'unknown'
}

// Secure Random String Generation
export const generateSecureToken = (length: number = 32): string => {
  const array = new Uint8Array(length)
  crypto.getRandomValues(array)
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('')
}
