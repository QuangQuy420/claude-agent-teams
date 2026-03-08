"use client"

import { useRouter } from "next/navigation"
import { Check, Lock, Star } from "lucide-react"
import { cn } from "@/lib/utils"

type LessonStatus = "completed" | "current" | "locked"

interface LessonButtonProps {
  id: string
  index: number
  status: LessonStatus
  totalLessons: number
}

export function LessonButton({ id, index, status, totalLessons }: LessonButtonProps) {
  const router = useRouter()

  // Create a zigzag pattern: offset alternates left and right
  // Pattern cycles every 4 items for a natural S-curve
  const cyclePosition = index % 4
  let offsetX = 0
  if (cyclePosition === 1) offsetX = 50
  if (cyclePosition === 2) offsetX = 70
  if (cyclePosition === 3) offsetX = 50

  const handleClick = () => {
    if (status !== "locked") {
      router.push(`/lesson/${id}`)
    }
  }

  return (
    <div
      className="relative flex justify-center"
      style={{ transform: `translateX(${offsetX}px)` }}
    >
      <button
        onClick={handleClick}
        disabled={status === "locked"}
        className={cn(
          "relative flex h-[70px] w-[70px] items-center justify-center rounded-full border-b-[6px] text-lg font-bold transition-all",
          status === "completed" && [
            "border-[#46a302] bg-[#58CC02] text-white",
            "hover:bg-[#4eb802] active:border-b-[2px] active:translate-y-[4px]",
          ],
          status === "current" && [
            "border-[#46a302] bg-[#58CC02] text-white",
            "animate-bounce shadow-[0_0_0_5px_rgba(88,204,2,0.3)]",
            "hover:bg-[#4eb802] active:border-b-[2px] active:translate-y-[4px]",
          ],
          status === "locked" && [
            "cursor-not-allowed border-[#b7b7b7] bg-[#e5e5e5] text-[#afafaf]",
          ]
        )}
        aria-label={
          status === "locked"
            ? `Lesson ${index + 1} - Locked`
            : status === "completed"
              ? `Lesson ${index + 1} - Completed`
              : `Lesson ${index + 1} - Start`
        }
      >
        {status === "completed" && <Check className="size-8" strokeWidth={3} />}
        {status === "current" && <Star className="size-8" strokeWidth={2.5} />}
        {status === "locked" && <Lock className="size-6" strokeWidth={2.5} />}
      </button>

      {/* Lesson number label */}
      {status !== "locked" && (
        <span
          className={cn(
            "absolute -bottom-6 text-xs font-semibold",
            status === "completed" ? "text-[#58CC02]" : "text-[#58CC02]"
          )}
        >
          {index + 1}
        </span>
      )}
    </div>
  )
}
