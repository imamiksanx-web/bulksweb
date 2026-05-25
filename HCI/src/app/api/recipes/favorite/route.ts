import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const userId = request.cookies.get('userId')?.value
    const { recipeId } = await request.json()

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    if (!recipeId) {
      return NextResponse.json(
        { error: 'Recipe ID is required' },
        { status: 400 }
      )
    }

    // Check if already favorited
    const existingFavorite = await db.favorite.findUnique({
      where: {
        userId_recipeId: {
          userId,
          recipeId
        }
      }
    })

    if (existingFavorite) {
      // Remove from favorites
      await db.favorite.delete({
        where: {
          userId_recipeId: {
            userId,
            recipeId
          }
        }
      })

      return NextResponse.json(
        { message: 'Removed from favorites', isFavorite: false },
        { status: 200 }
      )
    } else {
      // Add to favorites
      await db.favorite.create({
        data: {
          userId,
          recipeId
        }
      })

      return NextResponse.json(
        { message: 'Added to favorites', isFavorite: true },
        { status: 201 }
      )
    }

  } catch (error) {
    console.error('Favorite toggle error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const userId = request.cookies.get('userId')?.value

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const favorites = await db.favorite.findMany({
      where: { userId },
      include: {
        recipe: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({ favorites })

  } catch (error) {
    console.error('Get favorites error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}