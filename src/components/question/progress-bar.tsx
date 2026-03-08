"use client"

import { Heart } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface ProgressBarProps {
  current: number
  total: number
  hearts: number
}

export function ProgressBar({ current, total, hearts }: ProgressBarProps) {
  const percentage = (current / total) * 100

  return (
    <div className="flex items-center gap-4 w-full">
      <Progress value={percentage} className="flex-1" />
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Heart
            key={i}
            className={cn(
              "size-5 transition-all duration-300",
              i < hearts
                ? "fill-[#FF4B4B] text-[#FF4B4B]"
                : "fill-none text-gray-300"
            )}
          />
        ))}
      </div>
    </div>
  )
}
