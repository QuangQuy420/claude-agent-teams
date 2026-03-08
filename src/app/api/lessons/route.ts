import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth-utils"

export async function GET() {
  try {
    const user = await getCurrentUser()

    const units = await db.unit.findMany({
      orderBy: { order: "asc" },
      include: {
        lessons: {
          orderBy: { order: "asc" },
          include: {
            progress: user
              ? {
                  where: { userId: user.id },
                }
              : false,
          },
        },
      },
    })

    const unitsWithCount = units.map((unit) => ({
      ...unit,
      lessonCount: unit.lessons.length,
    }))

    return NextResponse.json(unitsWithCount)
  } catch (error) {
    console.error("Failed to fetch lessons:", error)
    return NextResponse.json(
      { error: "Failed to fetch lessons" },
      { status: 500 }
    )
  }
}
