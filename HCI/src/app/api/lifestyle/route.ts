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

    // Get today's log
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const todayLog = await db.lifestyleLog.findFirst({
      where: {
        userId,
        date: {
          gte: today,
          lt: tomorrow
        }
      }
    })

    // Get last 7 days of logs
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
    sevenDaysAgo.setHours(0, 0, 0, 0)

    const weeklyLogs = await db.lifestyleLog.findMany({
      where: {
        userId,
        date: {
          gte: sevenDaysAgo
        }
      },
      orderBy: {
        date: 'desc'
      }
    })

    return NextResponse.json({ todayLog, weeklyLogs })

  } catch (error) {
    console.error('Get lifestyle error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = request.cookies.get('userId')?.value
    const { sleep, workout, screenTime, meals, stress, score } = await request.json()

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Check if there's already an entry for today
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const existingLog = await db.lifestyleLog.findFirst({
      where: {
        userId,
        date: {
          gte: today,
          lt: tomorrow
        }
      }
    })

    let lifestyleLog
    if (existingLog) {
      // Update existing log
      lifestyleLog = await db.lifestyleLog.update({
        where: { id: existingLog.id },
        data: {
          sleep,
          workout,
          screenTime,
          meals,
          stress,
          score
        }
      })
    } else {
      // Create new log
      lifestyleLog = await db.lifestyleLog.create({
        data: {
          userId,
          sleep,
          workout,
          screenTime,
          meals,
          stress,
          score,
          date: new Date()
        }
      })
    }

    return NextResponse.json({ lifestyleLog }, { status: 201 })

  } catch (error) {
    console.error('Create lifestyle error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}