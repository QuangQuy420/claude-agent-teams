"use client"

import { cn } from "@/lib/utils"

interface StreakCalendarProps {
  completedDates: string[]
}

const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""]
const TOTAL_WEEKS = 12
const TOTAL_DAYS = TOTAL_WEEKS * 7

export function StreakCalendar({ completedDates }: StreakCalendarProps) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // Build a set of date strings for quick lookup
  const activeDays = new Set(
    completedDates.map((d) => {
      const date = new Date(d)
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
    })
  )

  // Generate the grid of days (last 84 days ending today)
  // We need to align to weeks: the last column ends on today's day-of-week
  const todayDow = today.getDay() // 0=Sun
  const endOffset = 6 - todayDow // days to fill the last column
  const days: { date: Date; active: boolean; future: boolean }[] = []

  for (let i = TOTAL_DAYS - 1 - endOffset; i >= -endOffset; i--) {
    const date = new Date(today)
    date.setDate(today.getDate() - i)
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
    days.push({
      date,
      active: activeDays.has(key),
      future: date > today,
    })
  }

  // Group into columns (weeks). Each column has 7 rows (Sun-Sat).
  const weeks: typeof days[] = []
  for (let w = 0; w < TOTAL_WEEKS; w++) {
    weeks.push(days.slice(w * 7, w * 7 + 7))
  }

  // Determine month labels for the top row
  const monthLabels: { label: string; colStart: number }[] = []
  let lastMonth = -1
  for (let w = 0; w < weeks.length; w++) {
    // Use the first day of each week to determine the month
    const firstDay = weeks[w][0]
    if (firstDay) {
      const month = firstDay.date.getMonth()
      if (month !== lastMonth) {
        monthLabels.push({
          label: firstDay.date.toLocaleString("en-US", { month: "short" }),
          colStart: w,
        })
        lastMonth = month
      }
    }
  }

  return (
    <div className="flex flex-col gap-1">
      {/* Month labels */}
      <div className="flex">
        <div className="w-8 shrink-0" />
        <div className="relative flex flex-1">
          {monthLabels.map((m, i) => (
            <span
              key={i}
              className="absolute text-xs text-muted-foreground"
              style={{ left: `${(m.colStart / TOTAL_WEEKS) * 100}%` }}
            >
              {m.label}
            </span>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-4 flex gap-[3px]">
        {/* Day labels column */}
        <div className="flex flex-col gap-[3px]">
          {DAY_LABELS.map((label, i) => (
            <div
              key={i}
              className="flex h-[13px] w-8 items-center text-[10px] text-muted-foreground"
            >
              {label}
            </div>
          ))}
        </div>

        {/* Week columns */}
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((day, di) => (
              <div
                key={di}
                title={
                  day.future
                    ? ""
                    : `${day.date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}${day.active ? " - Active" : ""}`
                }
                className={cn(
                  "size-[13px] rounded-[2px]",
                  day.future
                    ? "bg-transparent"
                    : day.active
                      ? "bg-[#58CC02]"
                      : "bg-muted"
                )}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
