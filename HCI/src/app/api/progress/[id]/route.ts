import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = request.cookies.get('userId')?.value
    const progressId = params.id

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Delete the progress entry
    await db.progress.deleteMany({
      where: {
        id: progressId,
        userId
      }
    })

    return NextResponse.json(
      { message: 'Progress entry deleted successfully' },
      { status: 200 }
    )

  } catch (error) {
    console.error('Delete progress error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}