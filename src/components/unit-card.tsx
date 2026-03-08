"use client"

import { LessonButton } from "@/components/lesson-button"

type LessonStatus = "completed" | "current" | "locked"

interface LessonData {
  id: string
  title: string
  order: number
  status: LessonStatus
}

interface UnitCardProps {
  title: string
  description: string
  order: number
  lessons: LessonData[]
  color?: string
}

const UNIT_COLORS = [
  "#58CC02", // green
  "#CE82FF", // purple
  "#00CD9C", // teal
  "#FF9600", // orange
  "#FF4B4B", // red
  "#2B70C9", // blue
]

export function UnitCard({ title, description, order, lessons, color }: UnitCardProps) {
  const unitColor = color ?? UNIT_COLORS[(order - 1) % UNIT_COLORS.length]

  return (
    <div className="w-full">
      {/* Unit banner */}
      <div
        className="flex items-center justify-between rounded-xl px-4 py-3 sm:px-6 sm:py-4"
        style={{ backgroundColor: unitColor }}
      >
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white/80">
            Unit {order}
          </h2>
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <p className="text-sm text-white/80">{description}</p>
        </div>
      </div>

      {/* Lessons path */}
      <div className="flex flex-col items-center gap-6 py-8">
        {lessons
          .sort((a, b) => a.order - b.order)
          .map((lesson, index) => (
            <LessonButton
              key={lesson.id}
              id={lesson.id}
              index={index}
              status={lesson.status}
              totalLessons={lessons.length}
            />
          ))}
      </div>
    </div>
  )
}
