"use client"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"

interface FillBlankProps {
  prompt: string
  value: string
  onChange: (value: string) => void
  status: "idle" | "correct" | "wrong"
  correctAnswer: string
}

export function FillBlank({
  prompt,
  value,
  onChange,
  status,
  correctAnswer,
}: FillBlankProps) {
  const parts = prompt.split("___")
  const hasBlank = parts.length > 1

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-lg mx-auto">
      <div className="text-xl font-bold text-center">
        {hasBlank ? (
          <span>
            {parts[0]}
            <span className="inline-block mx-1 px-3 py-1 rounded-lg bg-gray-100 border-b-2 border-gray-300 min-w-[80px] text-center">
              {value || "___"}
            </span>
            {parts[1]}
          </span>
        ) : (
          <span>{prompt}</span>
        )}
      </div>

      <div className="w-full space-y-3">
        <Input
          type="text"
          placeholder="Type your answer..."
          value={value}
          onChange={(e) => status === "idle" && onChange(e.target.value)}
          disabled={status !== "idle"}
          className={cn(
            "text-center text-lg h-12 rounded-xl border-2 border-b-4 transition-all",
            status === "correct" && "border-[#58CC02] bg-[#D7FFB8]",
            status === "wrong" && "border-[#FF4B4B] bg-[#FFDFE0]",
            status === "idle" && "border-gray-200 focus:border-[#84D8FF]"
          )}
          autoComplete="off"
        />
        {status === "wrong" && (
          <p className="text-sm text-center text-[#FF4B4B] font-medium">
            Correct answer: <span className="font-bold">{correctAnswer}</span>
          </p>
        )}
      </div>
    </div>
  )
}
