import { NextRequest, NextResponse } from 'next/server'
import { loginSchema } from '@/lib/validation/schemas'
import { verifyPassword, generateAccessToken, generateRefreshToken, setAuthCookies } from '@/lib/auth/jwt'
import { trackLoginAttempt, resetLoginAttempts, getClientIp, getUserAgent } from '@/lib/security/utils'
import prisma from '@/lib/db/prisma'
import { generateSecureToken } from '@/lib/security/utils'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate input
    const validation = loginSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.errors },
        { status: 400 }
      )
    }
    
    const { email, password } = validation.data
    const clientIp = getClientIp(request)
    
    // Check rate limiting
    const loginAttempt = trackLoginAttempt(clientIp)
    if (!loginAttempt.allowed) {
      const lockoutMinutes = Math.ceil((loginAttempt.lockoutTime! - Date.now()) / 60000)
      return NextResponse.json(
        { 
          error: 'Too many login attempts',
          message: `Account locked. Try again in ${lockoutMinutes} minutes.`,
          lockoutTime: loginAttempt.lockoutTime
        },
        { status: 429 }
      )
    }
    
    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
    })
    
    if (!user) {
      return NextResponse.json(
        { 
          error: 'Invalid credentials',
          remainingAttempts: loginAttempt.remainingAttempts
        },
        { status: 401 }
      )
    }
    
    // Verify password
    const isValidPassword = await verifyPassword(password, user.password)
    if (!isValidPassword) {
      // Log failed attempt
      await prisma.auditLog.create({
        data: {
          userId: user.id,
          action: 'LOGIN_FAILED',
          entity: 'User',
          entityId: user.id,
          details: 'Invalid password',
          ipAddress: clientIp,
          userAgent: getUserAgent(request),
        },
      })
      
      return NextResponse.json(
        { 
          error: 'Invalid credentials',
          remainingAttempts: loginAttempt.remainingAttempts
        },
        { status: 401 }
      )
    }
    
    // Reset login attempts on successful login
    resetLoginAttempts(clientIp)
    
    // Generate tokens
    const tokenPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    }
    
    const accessToken = generateAccessToken(tokenPayload)
    const refreshToken = generateRefreshToken(tokenPayload)
    
    // Create session
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7) // 7 days
    
    await prisma.session.create({
      data: {
        userId: user.id,
        token: generateSecureToken(),
        refreshToken,
        expiresAt,
        ipAddress: clientIp,
        userAgent: getUserAgent(request),
      },
    })
    
    // Log successful login
    await prisma.auditLog.create({
      data: {
        userId: user.id,
        action: 'LOGIN_SUCCESS',
        entity: 'User',
        entityId: user.id,
        ipAddress: clientIp,
        userAgent: getUserAgent(request),
      },
    })
    
    // Set cookies
    await setAuthCookies(accessToken, refreshToken)
    
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
