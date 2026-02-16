import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyAccessToken } from '@/lib/auth/jwt'

const publicPaths = ['/', '/login', '/api/auth/login', '/api/auth/refresh']
const adminPaths = ['/admin']
const apiAdminPaths = ['/api/admin', '/api/projects', '/api/blog', '/api/files', '/api/skills']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Check if path requires authentication
  const isAdminPath = adminPaths.some(path => pathname.startsWith(path))
  const isApiAdminPath = apiAdminPaths.some(path => pathname.startsWith(path))
  
  if (isAdminPath || isApiAdminPath) {
    const token = request.cookies.get('accessToken')?.value
    
    if (!token) {
      if (isAdminPath) {
        return NextResponse.redirect(new URL('/login', request.url))
      }
      return NextResponse.json(
        { error: 'Unauthorized', message: 'Authentication required' },
        { status: 401 }
      )
    }
    
    const payload = verifyAccessToken(token)
    
    if (!payload) {
      if (isAdminPath) {
        return NextResponse.redirect(new URL('/login', request.url))
      }
      return NextResponse.json(
        { error: 'Unauthorized', message: 'Invalid or expired token' },
        { status: 401 }
      )
    }
    
    // Add user info to request headers for API routes
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set('x-user-id', payload.userId)
    requestHeaders.set('x-user-email', payload.email)
    requestHeaders.set('x-user-role', payload.role)
    
    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    })
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/admin/:path*',
    '/api/projects/:path*',
    '/api/blog/:path*',
    '/api/files/:path*',
    '/api/skills/:path*',
  ],
}
