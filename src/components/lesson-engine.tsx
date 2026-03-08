"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { QuestionType } from "@/generated/prisma/enums"
import { ProgressBar } from "@/components/question/progress-bar"
import { MultipleChoice } from "@/components/question/multiple-choice"
import { FillBlank } from "@/components/question/fill-blank"
import { Translate } from "@/components/question/translate"
import { LessonComplete } from "@/components/lesson-complete"

type QuestionWithOptions = {
  id: string
  lessonId: string
  type: QuestionType
  prompt: string
  correctAnswer: string
  order: number
  options: {
    id: string
    questionId: string
    text: string
    isCorrect: boolean
  }[]
}

type LessonWithQuestions = {
  id: string
  unitId: string
  title: string
  order: number
  questions: QuestionWithOptions[]
}

interface LessonEngineProps {
  lesson: LessonWithQuestions
}

export function LessonEngine({ lesson }: LessonEngineProps) {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [hearts, setHearts] = useState(5)
  const [correctCount, setCorrectCount] = useState(0)
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle")
  const [isComplete, setIsComplete] = useState(false)
  const [isOutOfHearts, setIsOutOfHearts] = useState(false)

  // Answer state
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null)
  const [textAnswer, setTextAnswer] = useState("")

  // Animation state
  const [flashClass, setFlashClass] = useState("")

  const questions = lesson.questions
  const currentQuestion = questions[currentIndex]

  const checkAnswer = useCallback(() => {
    if (status !== "idle") return

    const question = currentQuestion
    let isCorrect = false

    if (question.type === QuestionType.MULTIPLE_CHOICE) {
      if (!selectedOptionId) return
      const selected = question.options.find((o) => o.id === selectedOptionId)
      isCorrect = selected?.isCorrect ?? false
    } else {
      if (!textAnswer.trim()) return
      isCorrect =
        textAnswer.trim().toLowerCase() ===
        question.correctAnswer.trim().toLowerCase()
    }

    if (isCorrect) {
      setStatus("correct")
      setCorrectCount((c) => c + 1)
      setFlashClass("animate-correct-flash")
    } else {
      setStatus("wrong")
      const newHearts = hearts - 1
      setHearts(newHearts)
      setFlashClass("animate-wrong-shake")
      if (newHearts <= 0) {
        setTimeout(() => setIsOutOfHearts(true), 1000)
      }
    }
  }, [status, currentQuestion, selectedOptionId, textAnswer, hearts])

  const handleContinue = useCallback(() => {
    if (currentIndex + 1 >= questions.length) {
      setIsComplete(true)
    } else {
      setCurrentIndex((i) => i + 1)
      setStatus("idle")
      setSelectedOptionId(null)
      setTextAnswer("")
      setFlashClass("")
    }
  }, [currentIndex, questions.length])

  const handleRetry = useCallback(() => {
    setCurrentIndex(0)
    setHearts(5)
    setCorrectCount(0)
    setStatus("idle")
    setSelectedOptionId(null)
    setTextAnswer("")
    setFlashClass("")
    setIsOutOfHearts(false)
    setIsComplete(false)
  }, [])

  if (isComplete) {
    return (
      <LessonComplete
        lessonId={lesson.id}
        correctCount={correctCount}
        totalQuestions={questions.length}
      />
    )
  }

  if (isOutOfHearts) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white gap-6">
        <div className="text-6xl">💔</div>
        <h1 className="text-2xl font-extrabold text-[#FF4B4B]">
          You ran out of hearts!
        </h1>
        <p className="text-gray-500 text-center max-w-sm">
          Practice makes perfect. Try again and you&apos;ll get it!
        </p>
        <div className="flex gap-4 mt-4">
          <Button
            onClick={() => router.push("/learn")}
            variant="outline"
            className="h-12 px-8 rounded-xl text-base font-bold"
          >
            Back to Learn
          </Button>
          <Button
            onClick={handleRetry}
            className="h-12 px-8 rounded-xl text-base font-bold bg-[#58CC02] hover:bg-[#4CAD02] text-white border-b-4 border-[#46A302] active:border-b-0 active:translate-y-1 transition-all"
          >
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  const hasAnswer =
    currentQuestion.type === QuestionType.MULTIPLE_CHOICE
      ? selectedOptionId !== null
      : textAnswer.trim().length > 0

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-white">
      {/* Top bar */}
      <div className="flex items-center gap-4 px-4 pt-4 pb-2">
        <button
          onClick={() => router.push("/learn")}
          className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Exit lesson"
        >
          <X className="size-6 text-gray-400" />
        </button>
        <ProgressBar
          current={currentIndex}
          total={questions.length}
          hearts={hearts}
        />
      </div>

      {/* Question area */}
      <div
        className={cn(
          "flex-1 flex items-center justify-center px-6",
          flashClass
        )}
        onAnimationEnd={() => setFlashClass("")}
      >
        {currentQuestion.type === QuestionType.MULTIPLE_CHOICE && (
          <MultipleChoice
            prompt={currentQuestion.prompt}
            options={currentQuestion.options}
            selectedId={selectedOptionId}
            onSelect={setSelectedOptionId}
            status={status}
          />
        )}
        {currentQuestion.type === QuestionType.FILL_BLANK && (
          <FillBlank
            prompt={currentQuestion.prompt}
            value={textAnswer}
            onChange={setTextAnswer}
            status={status}
            correctAnswer={currentQuestion.correctAnswer}
          />
        )}
        {currentQuestion.type === QuestionType.TRANSLATE && (
          <Translate
            prompt={currentQuestion.prompt}
            value={textAnswer}
            onChange={setTextAnswer}
            status={status}
            correctAnswer={currentQuestion.correctAnswer}
          />
        )}
      </div>

      {/* Bottom bar */}
      <div
        className={cn(
          "border-t p-4 transition-colors duration-300",
          status === "correct" && "bg-[#D7FFB8] border-[#58CC02]",
          status === "wrong" && "bg-[#FFDFE0] border-[#FF4B4B]"
        )}
      >
        <div className="max-w-lg mx-auto flex items-center justify-between">
          {status !== "idle" && (
            <p
              className={cn(
                "font-bold text-sm",
                status === "correct" && "text-[#58CC02]",
                status === "wrong" && "text-[#FF4B4B]"
              )}
            >
              {status === "correct"
                ? "Great job!"
                : "Correct solution: " + currentQuestion.correctAnswer}
            </p>
          )}
          <div className={cn(status === "idle" && "w-full")}>
            {status === "idle" ? (
              <Button
                onClick={checkAnswer}
                disabled={!hasAnswer}
                className={cn(
                  "w-full h-12 rounded-xl text-base font-bold transition-all",
                  hasAnswer
                    ? "bg-[#58CC02] hover:bg-[#4CAD02] text-white border-b-4 border-[#46A302] active:border-b-0 active:translate-y-1"
                    : "bg-gray-200 text-gray-400 border-b-4 border-gray-300 cursor-not-allowed"
                )}
              >
                Check
              </Button>
            ) : (
              <Button
                onClick={handleContinue}
                className={cn(
                  "h-12 px-12 rounded-xl text-base font-bold text-white border-b-4 active:border-b-0 active:translate-y-1 transition-all",
                  status === "correct"
                    ? "bg-[#58CC02] hover:bg-[#4CAD02] border-[#46A302]"
                    : "bg-[#FF4B4B] hover:bg-[#E04343] border-[#CC3C3C]"
                )}
              >
                Continue
              </Button>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes correct-flash {
          0% { background-color: transparent; }
          30% { background-color: rgba(88, 204, 2, 0.1); }
          100% { background-color: transparent; }
        }
        @keyframes wrong-shake {
          0%, 100% { transform: translateX(0); }
          10%, 50%, 90% { transform: translateX(-4px); }
          30%, 70% { transform: translateX(4px); }
        }
        .animate-correct-flash {
          animation: correct-flash 0.6s ease-out;
        }
        .animate-wrong-shake {
          animation: wrong-shake 0.4s ease-out;
        }
      `}</style>
    </div>
  )
}
