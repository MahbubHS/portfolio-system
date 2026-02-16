import { NextRequest, NextResponse } from 'next/server'
import { 
  verifyRefreshToken, 
  generateAccessToken, 
  generateRefreshToken, 
  setAuthCookies,
  getRefreshTokenFromCookies 
} from '@/lib/auth/jwt'
import prisma from '@/lib/db/prisma'
import { generateSecureToken } from '@/lib/security/utils'

export async function POST(request: NextRequest) {
  try {
    const refreshToken = await getRefreshTokenFromCookies()
    
    if (!refreshToken) {
      return NextResponse.json(
        { error: 'Refresh token not found' },
        { status: 401 }
      )
    }
    
    // Verify refresh token
    const payload = verifyRefreshToken(refreshToken)
    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid refresh token' },
        { status: 401 }
      )
    }
    
    // Check if session exists and is valid
    const session = await prisma.session.findUnique({
      where: { refreshToken },
      include: { user: true },
    })
    
    if (!session || session.expiresAt < new Date()) {
      return NextResponse.json(
        { error: 'Session expired' },
        { status: 401 }
      )
    }
    
    // Generate new tokens
    const newTokenPayload = {
      userId: session.user.id,
      email: session.user.email,
      role: session.user.role,
    }
    
    const newAccessToken = generateAccessToken(newTokenPayload)
    const newRefreshToken = generateRefreshToken(newTokenPayload)
    
    // Update session with new refresh token
    await prisma.session.update({
      where: { id: session.id },
      data: {
        refreshToken: newRefreshToken,
        token: generateSecureToken(),
      },
    })
    
    // Set new cookies
    await setAuthCookies(newAccessToken, newRefreshToken)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Token refresh error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
