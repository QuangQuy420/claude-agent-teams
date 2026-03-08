"use client"

import { cn } from "@/lib/utils"

interface MultipleChoiceProps {
  prompt: string
  options: { id: string; text: string; isCorrect: boolean }[]
  selectedId: string | null
  onSelect: (id: string) => void
  status: "idle" | "correct" | "wrong"
}

export function MultipleChoice({
  prompt,
  options,
  selectedId,
  onSelect,
  status,
}: MultipleChoiceProps) {
  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-lg mx-auto">
      <h2 className="text-lg sm:text-xl font-bold text-center">{prompt}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
        {options.map((option) => {
          const isSelected = selectedId === option.id
          const showCorrect = status !== "idle" && option.isCorrect
          const showWrong = status === "wrong" && isSelected && !option.isCorrect

          return (
            <button
              key={option.id}
              onClick={() => status === "idle" && onSelect(option.id)}
              disabled={status !== "idle"}
              className={cn(
                "rounded-xl border-2 border-b-4 p-4 text-center font-medium transition-all duration-200",
                "min-h-[44px] break-words hover:bg-gray-50 active:border-b-2 active:translate-y-0.5",
                status === "idle" && isSelected && "border-[#84D8FF] bg-[#DDF4FF]",
                status === "idle" && !isSelected && "border-gray-200",
                showCorrect && "border-[#58CC02] bg-[#D7FFB8]",
                showWrong && "border-[#FF4B4B] bg-[#FFDFE0]",
                status !== "idle" && "cursor-default"
              )}
            >
              {option.text}
            </button>
          )
        })}
      </div>
    </div>
  )
}
