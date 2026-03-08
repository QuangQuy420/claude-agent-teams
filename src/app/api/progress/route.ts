import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { requireAuth } from "@/lib/auth-utils"

export async function POST(request: Request) {
  try {
    const user = await requireAuth()

    const body = await request.json()
    const { lessonId, score, completed } = body

    if (!lessonId || score === undefined || completed === undefined) {
      return NextResponse.json(
        { error: "Missing required fields: lessonId, score, completed" },
        { status: 400 }
      )
    }

    // Upsert the user's progress for this lesson
    await db.userProgress.upsert({
      where: {
        userId_lessonId: {
          userId: user.id!,
          lessonId,
        },
      },
      update: {
        score,
        completed,
        completedAt: completed ? new Date() : null,
      },
      create: {
        userId: user.id!,
        lessonId,
        score,
        completed,
        completedAt: completed ? new Date() : null,
      },
    })

    // Calculate streak update
    const currentUser = await db.user.findUnique({
      where: { id: user.id! },
    })

    if (!currentUser) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      )
    }

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    let newStreak = 1

    if (currentUser.lastActiveDate) {
      const lastActive = new Date(currentUser.lastActiveDate)
      const lastActiveDay = new Date(
        lastActive.getFullYear(),
        lastActive.getMonth(),
        lastActive.getDate()
      )

      const diffMs = today.getTime() - lastActiveDay.getTime()
      const diffDays = diffMs / (1000 * 60 * 60 * 24)

      if (diffDays === 0) {
        // Same day - keep current streak
        newStreak = currentUser.streak
      } else if (diffDays === 1) {
        // Yesterday - increment streak
        newStreak = currentUser.streak + 1
      } else {
        // More than one day gap - reset to 1
        newStreak = 1
      }
    }

    // Update user stats
    const updatedUser = await db.user.update({
      where: { id: user.id! },
      data: {
        xp: { increment: score * 10 },
        streak: newStreak,
        hearts: 5,
        lastActiveDate: now,
      },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        xp: true,
        streak: true,
        hearts: true,
        lastActiveDate: true,
      },
    })

    return NextResponse.json(updatedUser)
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }
    console.error("Failed to save progress:", error)
    return NextResponse.json(
      { error: "Failed to save progress" },
      { status: 500 }
    )
  }
}
