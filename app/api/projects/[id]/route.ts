import { NextRequest, NextResponse } from 'next/server'
import { projectSchema } from '@/lib/validation/schemas'
import prisma from '@/lib/db/prisma'
import { getClientIp, getUserAgent } from '@/lib/security/utils'

// GET - Get single project
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        files: {
          include: {
            file: true,
          },
        },
      },
    })
    
    if (!project) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({ project })
  } catch (error) {
    console.error('Get project error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PUT - Update project
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = request.headers.get('x-user-id')
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const { id } = await params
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
    
    // Check if project exists
    const existingProject = await prisma.project.findUnique({
      where: { id },
    })
    
    if (!existingProject) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }
    
    // Check if slug is being changed and if it conflicts
    if (data.slug !== existingProject.slug) {
      const slugConflict = await prisma.project.findUnique({
        where: { slug: data.slug },
      })
      
      if (slugConflict) {
        return NextResponse.json(
          { error: 'A project with this slug already exists' },
          { status: 409 }
        )
      }
    }
    
    // Update project
    const project = await prisma.project.update({
      where: { id },
      data: {
        ...data,
        publishedAt:
          data.status === 'PUBLISHED' && !existingProject.publishedAt
            ? new Date()
            : existingProject.publishedAt,
      },
    })
    
    // Log action
    await prisma.auditLog.create({
      data: {
        userId,
        action: 'PROJECT_UPDATED',
        entity: 'Project',
        entityId: project.id,
        details: JSON.stringify({ title: project.title }),
        ipAddress: getClientIp(request),
        userAgent: getUserAgent(request),
      },
    })
    
    return NextResponse.json({ project })
  } catch (error) {
    console.error('Update project error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// DELETE - Delete project
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = request.headers.get('x-user-id')
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const { id } = await params
    
    const project = await prisma.project.findUnique({
      where: { id },
    })
    
    if (!project) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }
    
    await prisma.project.delete({
      where: { id },
    })
    
    // Log action
    await prisma.auditLog.create({
      data: {
        userId,
        action: 'PROJECT_DELETED',
        entity: 'Project',
        entityId: id,
        details: JSON.stringify({ title: project.title }),
        ipAddress: getClientIp(request),
        userAgent: getUserAgent(request),
      },
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete project error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
