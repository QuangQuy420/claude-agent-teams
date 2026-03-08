"use client"

import { cn } from "@/lib/utils"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

interface LeaderboardItemProps {
  rank: number
  name: string
  image: string | null
  xp: number
  isCurrentUser: boolean
  maxXp: number
}

function getRankDisplay(rank: number) {
  switch (rank) {
    case 1:
      return { emoji: "\uD83E\uDD47", label: "1st" }
    case 2:
      return { emoji: "\uD83E\uDD48", label: "2nd" }
    case 3:
      return { emoji: "\uD83E\uDD49", label: "3rd" }
    default:
      return { emoji: null, label: `${rank}` }
  }
}

function getRankStyle(rank: number) {
  switch (rank) {
    case 1:
      return "bg-[#FFD700]/10 border-[#FFD700]/40"
    case 2:
      return "bg-[#C0C0C0]/10 border-[#C0C0C0]/40"
    case 3:
      return "bg-[#CD7F32]/10 border-[#CD7F32]/40"
    default:
      return "bg-transparent border-transparent"
  }
}

export function LeaderboardItem({
  rank,
  name,
  image,
  xp,
  isCurrentUser,
  maxXp,
}: LeaderboardItemProps) {
  const { emoji, label } = getRankDisplay(rank)
  const isTopThree = rank <= 3
  const barWidth = maxXp > 0 ? (xp / maxXp) * 100 : 0

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl border-2 px-4 transition-colors",
        isTopThree ? "py-3.5" : "py-2.5",
        getRankStyle(rank),
        isCurrentUser && "border-green-500/60 bg-green-50 dark:bg-green-950/30"
      )}
    >
      {/* Rank */}
      <div
        className={cn(
          "flex w-9 shrink-0 items-center justify-center font-bold",
          isTopThree ? "text-lg" : "text-sm text-muted-foreground"
        )}
      >
        {emoji ? (
          <span className="text-xl">{emoji}</span>
        ) : (
          <span>{label}</span>
        )}
      </div>

      {/* Avatar */}
      <Avatar size={isTopThree ? "lg" : "default"}>
        {image && <AvatarImage src={image} alt={name} />}
        <AvatarFallback>
          {name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2)}
        </AvatarFallback>
      </Avatar>

      {/* Name + XP bar */}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span
          className={cn(
            "truncate font-medium",
            isTopThree ? "text-base" : "text-sm",
            isCurrentUser && "text-green-700 dark:text-green-400"
          )}
        >
          {name}
          {isCurrentUser && (
            <span className="ml-1.5 text-xs font-normal text-green-600 dark:text-green-500">
              (you)
            </span>
          )}
        </span>
        <div className="flex items-center gap-2">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className={cn(
                "h-full rounded-full transition-all",
                rank === 1
                  ? "bg-[#FFD700]"
                  : rank === 2
                    ? "bg-[#C0C0C0]"
                    : rank === 3
                      ? "bg-[#CD7F32]"
                      : isCurrentUser
                        ? "bg-green-500"
                        : "bg-primary/60"
              )}
              style={{ width: `${barWidth}%` }}
            />
          </div>
          <span
            className={cn(
              "shrink-0 text-xs font-semibold tabular-nums",
              isTopThree ? "text-foreground" : "text-muted-foreground"
            )}
          >
            {xp.toLocaleString()} XP
          </span>
        </div>
      </div>
    </div>
  )
}
