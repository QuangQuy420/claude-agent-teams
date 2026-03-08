import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { UnitCard } from "@/components/unit-card"

type LessonStatus = "completed" | "current" | "locked"

export default async function LearnPage() {
  const session = await auth()

  const units = await db.unit.findMany({
    orderBy: { order: "asc" },
    include: {
      lessons: {
        orderBy: { order: "asc" },
      },
    },
  })

  // Fetch user progress if authenticated
  const completedLessonIds = new Set<string>()

  if (session?.user?.id) {
    const progress = await db.userProgress.findMany({
      where: {
        userId: session.user.id,
        completed: true,
      },
      select: { lessonId: true },
    })

    for (const p of progress) {
      completedLessonIds.add(p.lessonId)
    }
  }

  // Build a flat ordered list of all lessons across units to determine
  // which lesson is "current" (the first non-completed one)
  const allLessons = units.flatMap((unit) =>
    unit.lessons.map((lesson) => ({
      ...lesson,
      unitOrder: unit.order,
    }))
  )

  let foundCurrent = false
  const lessonStatusMap = new Map<string, LessonStatus>()

  for (const lesson of allLessons) {
    if (completedLessonIds.has(lesson.id)) {
      lessonStatusMap.set(lesson.id, "completed")
    } else if (!foundCurrent) {
      lessonStatusMap.set(lesson.id, "current")
      foundCurrent = true
    } else {
      lessonStatusMap.set(lesson.id, "locked")
    }
  }

  // If not logged in, make the first lesson "current" and rest "locked"
  if (!session?.user) {
    let first = true
    for (const lesson of allLessons) {
      if (first) {
        lessonStatusMap.set(lesson.id, "current")
        first = false
      } else {
        lessonStatusMap.set(lesson.id, "locked")
      }
    }
  }

  const unitsWithStatus = units.map((unit) => ({
    ...unit,
    lessons: unit.lessons.map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      order: lesson.order,
      status: lessonStatusMap.get(lesson.id) ?? ("locked" as LessonStatus),
    })),
  }))

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold text-neutral-700">Learning Path</h1>

      {unitsWithStatus.length === 0 && (
        <p className="text-neutral-500">No units available yet. Check back soon!</p>
      )}

      {unitsWithStatus.map((unit) => (
        <UnitCard
          key={unit.id}
          title={unit.title}
          description={unit.description}
          order={unit.order}
          lessons={unit.lessons}
        />
      ))}
    </div>
  )
}
