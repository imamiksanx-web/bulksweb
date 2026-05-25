import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = request.cookies.get('userId')?.value
    const todoId = params.id

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Find the todo first
    const todo = await db.todo.findFirst({
      where: {
        id: todoId,
        userId
      }
    })

    if (!todo) {
      return NextResponse.json(
        { error: 'Todo not found' },
        { status: 404 }
      )
    }

    // Toggle the status
    const updatedTodo = await db.todo.update({
      where: { id: todoId },
      data: {
        status: !todo.status
      }
    })

    return NextResponse.json({ todo: updatedTodo })

  } catch (error) {
    console.error('Toggle todo error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = request.cookies.get('userId')?.value
    const todoId = params.id

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Delete the todo
    await db.todo.deleteMany({
      where: {
        id: todoId,
        userId
      }
    })

    return NextResponse.json(
      { message: 'Todo deleted successfully' },
      { status: 200 }
    )

  } catch (error) {
    console.error('Delete todo error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}