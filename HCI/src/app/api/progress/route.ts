import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const userId = request.cookies.get('userId')?.value

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const progress = await db.progress.findMany({
      where: { userId },
      orderBy: {
        date: 'desc'
      },
      take: 30 // Last 30 entries
    })

    return NextResponse.json({ progress })

  } catch (error) {
    console.error('Get progress error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = request.cookies.get('userId')?.value
    const formData = await request.formData()

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const weight = parseFloat(formData.get('weight') as string)
    const photo = formData.get('photo') as File | null

    if (!weight || weight <= 0) {
      return NextResponse.json(
        { error: 'Valid weight is required' },
        { status: 400 }
      )
    }

    let photoUrl = ''
    if (photo) {
      // In production, you would upload to a cloud storage service
      // For now, we'll just store the filename
      photoUrl = `/uploads/${photo.name}`
    }

    // Check if there's already an entry for today
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const existingEntry = await db.progress.findFirst({
      where: {
        userId,
        date: {
          gte: today,
          lt: tomorrow
        }
      }
    })

    let progress
    if (existingEntry) {
      // Update existing entry
      progress = await db.progress.update({
        where: { id: existingEntry.id },
        data: {
          weight,
          photo: photoUrl || existingEntry.photo
        }
      })
    } else {
      // Create new entry
      progress = await db.progress.create({
        data: {
          userId,
          weight,
          photo: photoUrl,
          date: new Date()
        }
      })
    }

    return NextResponse.json({ progress }, { status: 201 })

  } catch (error) {
    console.error('Create progress error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}