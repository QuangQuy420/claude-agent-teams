"use client"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"

interface TranslateProps {
  prompt: string
  value: string
  onChange: (value: string) => void
  status: "idle" | "correct" | "wrong"
  correctAnswer: string
}

export function Translate({
  prompt,
  value,
  onChange,
  status,
  correctAnswer,
}: TranslateProps) {
  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-lg mx-auto">
      <div className="space-y-2 text-center">
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
          Translate this sentence
        </p>
        <h2 className="text-xl font-bold">{prompt}</h2>
      </div>

      <div className="w-full space-y-3">
        <Input
          type="text"
          placeholder="Type the English translation..."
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
