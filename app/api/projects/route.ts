import { NextRequest, NextResponse } from 'next/server'
import { projectSchema } from '@/lib/validation/schemas'
import prisma from '@/lib/db/prisma'
import { getClientIp, getUserAgent } from '@/lib/security/utils'

// GET - List all projects (with optional filters)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const featured = searchParams.get('featured')
    const limit = parseInt(searchParams.get('limit') || '10', 10)
    const page = parseInt(searchParams.get('page') || '1', 10)
    
    const where: any = {}
    if (status) where.status = status
    if (featured) where.featured = featured === 'true'
    
    const [projects, total] = await Promise.all([
      prisma.project.findMany({
        where,
        include: {
          files: {
            include: {
              file: true,
            },
          },
        },
        orderBy: [
          { order: 'asc' },
          { createdAt: 'desc' },
        ],
        take: limit,
        skip: (page - 1) * limit,
      }),
      prisma.project.count({ where }),
    ])
    
    return NextResponse.json({
      projects,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Get projects error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST - Create new project
export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id')
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const body = await request.json()
    
    // Validate input
    const validation = projectSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.errors },
        { status: 400 }
      )
    }
    
    const data = validation.data
    
    // Check if slug already exists
    const existingProject = await prisma.project.findUnique({
      where: { slug: data.slug },
    })
    
    if (existingProject) {
      return NextResponse.json(
        { error: 'A project with this slug already exists' },
        { status: 409 }
      )
    }
    
    // Get the highest order number
    const lastProject = await prisma.project.findFirst({
      orderBy: { order: 'desc' },
    })
    const order = (lastProject?.order || 0) + 1
    
    // Create project
    const project = await prisma.project.create({
      data: {
        ...data,
        order,
        publishedAt: data.status === 'PUBLISHED' ? new Date() : null,
      },
    })
    
    // Log action
    await prisma.auditLog.create({
      data: {
        userId,
        action: 'PROJECT_CREATED',
        entity: 'Project',
        entityId: project.id,
        details: JSON.stringify({ title: project.title }),
        ipAddress: getClientIp(request),
        userAgent: getUserAgent(request),
      },
    })
    
    return NextResponse.json({ project }, { status: 201 })
  } catch (error) {
    console.error('Create project error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
