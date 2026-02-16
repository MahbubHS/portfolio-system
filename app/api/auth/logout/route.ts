import { NextRequest, NextResponse } from 'next/server'
import { clearAuthCookies, getRefreshTokenFromCookies } from '@/lib/auth/jwt'
import prisma from '@/lib/db/prisma'
import { getClientIp, getUserAgent } from '@/lib/security/utils'

export async function POST(request: NextRequest) {
  try {
    const refreshToken = await getRefreshTokenFromCookies()
    const clientIp = getClientIp(request)
    const userId = request.headers.get('x-user-id')
    
    // Delete session if refresh token exists
    if (refreshToken) {
      await prisma.session.deleteMany({
        where: { refreshToken },
      })
    }
    
    // Log logout
    if (userId) {
      await prisma.auditLog.create({
        data: {
          userId,
          action: 'LOGOUT',
          entity: 'User',
          entityId: userId,
          ipAddress: clientIp,
          userAgent: getUserAgent(request),
        },
      })
    }
    
    // Clear cookies
    await clearAuthCookies()
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Logout error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
