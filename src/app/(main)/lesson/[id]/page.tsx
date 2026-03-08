import { notFound } from "next/navigation"
import { db } from "@/lib/db"
import { LessonEngine } from "@/components/lesson-engine"

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const lesson = await db.lesson.findUnique({
    where: { id },
    include: {
      questions: {
        orderBy: { order: "asc" },
        include: {
          options: true,
        },
      },
    },
  })

  if (!lesson) {
    notFound()
  }

  return <LessonEngine lesson={lesson} />
}
