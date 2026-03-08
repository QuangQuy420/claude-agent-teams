"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Check, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface LessonCompleteProps {
  lessonId: string
  correctCount: number
  totalQuestions: number
}

export function LessonComplete({
  lessonId,
  correctCount,
  totalQuestions,
}: LessonCompleteProps) {
  const router = useRouter()
  const [saved, setSaved] = useState(false)
  const [showContent, setShowContent] = useState(false)

  const xpEarned = correctCount * 10
  const accuracy = Math.round((correctCount / totalQuestions) * 100)

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 100)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!saved) {
      fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessonId,
          score: accuracy,
          completed: true,
        }),
      })
        .then(() => setSaved(true))
        .catch(() => setSaved(true))
    }
  }, [lessonId, accuracy, saved])

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
      {/* Confetti particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="confetti-particle absolute"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
              backgroundColor: ["#58CC02", "#FF4B4B", "#FFC800", "#84D8FF", "#CE82FF"][
                i % 5
              ],
              width: `${6 + Math.random() * 8}px`,
              height: `${6 + Math.random() * 8}px`,
            }}
          />
        ))}
      </div>

      <div
        className={cn(
          "flex flex-col items-center gap-6 transition-all duration-700",
          showContent
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        )}
      >
        {/* Star / checkmark animation */}
        <div className="relative">
          <div className="star-pulse flex items-center justify-center size-24 rounded-full bg-[#FFC800]">
            <Star className="size-12 fill-white text-white" />
          </div>
          <div className="absolute -bottom-1 -right-1 flex items-center justify-center size-10 rounded-full bg-[#58CC02]">
            <Check className="size-6 text-white" strokeWidth={3} />
          </div>
        </div>

        <h1 className="text-3xl font-extrabold text-[#58CC02]">
          Lesson Complete!
        </h1>

        {/* Stats */}
        <div className="flex gap-4 sm:gap-8 mt-4">
          <div className="flex flex-col items-center gap-1">
            <span className="text-3xl font-extrabold text-[#FFC800]">
              {xpEarned}
            </span>
            <span className="text-sm font-medium text-gray-500 uppercase">
              XP Earned
            </span>
          </div>
          <div className="w-px bg-gray-200" />
          <div className="flex flex-col items-center gap-1">
            <span className="text-3xl font-extrabold text-[#58CC02]">
              {accuracy}%
            </span>
            <span className="text-sm font-medium text-gray-500 uppercase">
              Accuracy
            </span>
          </div>
        </div>

        <p className="text-gray-500 text-sm mt-2">
          Great work! Keep your streak going!
        </p>

        <Button
          onClick={() => router.push("/learn")}
          className="mt-4 h-12 w-full sm:w-auto px-8 sm:px-16 rounded-xl text-base font-bold bg-[#58CC02] hover:bg-[#4CAD02] text-white border-b-4 border-[#46A302] active:border-b-0 active:translate-y-1 transition-all"
        >
          Continue
        </Button>
      </div>

      <style jsx>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        .confetti-particle {
          animation: confetti-fall linear infinite;
          border-radius: 2px;
          top: -20px;
        }
        @keyframes star-pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
        .star-pulse {
          animation: star-pulse 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
