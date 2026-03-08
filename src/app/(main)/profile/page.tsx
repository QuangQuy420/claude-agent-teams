import { redirect } from "next/navigation"
import { Zap, Flame, BookOpen, Heart } from "lucide-react"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatsCard } from "@/components/stats-card"
import { StreakCalendar } from "@/components/streak-calendar"

export default async function ProfilePage() {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/login")
  }

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    include: {
      progress: {
        where: { completed: true },
        select: { completedAt: true },
      },
    },
  })

  if (!user) {
    redirect("/login")
  }

  const completedLessonsCount = user.progress.length

  const completedDates = user.progress
    .filter((p) => p.completedAt !== null)
    .map((p) => p.completedAt!.toISOString())

  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user.email?.charAt(0).toUpperCase() ?? "?"

  const memberSince = user.createdAt.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-8">
      {/* Profile Header */}
      <Card>
        <CardContent className="flex flex-col items-center gap-3 py-6">
          <Avatar className="size-24" size="lg">
            {user.image && <AvatarImage src={user.image} alt={user.name ?? "Avatar"} />}
            <AvatarFallback className="text-2xl">{initials}</AvatarFallback>
          </Avatar>
          <div className="text-center">
            <h1 className="text-xl font-bold">{user.name ?? "Learner"}</h1>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Member since {memberSince}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatsCard
          icon={Zap}
          label="Total XP"
          value={user.xp}
          color="text-[#FFC800]"
        />
        <StatsCard
          icon={Flame}
          label="Current Streak"
          value={user.streak}
          color="text-[#FF9600]"
        />
        <StatsCard
          icon={BookOpen}
          label="Lessons Completed"
          value={completedLessonsCount}
          color="text-[#58CC02]"
        />
        <StatsCard
          icon={Heart}
          label="Hearts"
          value={user.hearts}
          color="text-[#FF4B4B]"
        />
      </div>

      {/* Streak Calendar */}
      <Card>
        <CardHeader>
          <CardTitle>Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <StreakCalendar completedDates={completedDates} />
        </CardContent>
      </Card>
    </div>
  )
}
