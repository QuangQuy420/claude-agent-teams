import { Trophy } from "lucide-react"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { LeaderboardItem } from "@/components/leaderboard-item"

export default async function LeaderboardPage() {
  const session = await auth()
  const currentUserId = session?.user?.id ?? null

  // Fetch top 20 users ordered by XP descending
  const topUsers = await db.user.findMany({
    orderBy: { xp: "desc" },
    take: 20,
    select: {
      id: true,
      name: true,
      image: true,
      xp: true,
    },
  })

  const maxXp = topUsers.length > 0 ? topUsers[0].xp : 0
  const topUserIds = new Set(topUsers.map((u) => u.id))

  // Check if current user is in top 20; if not, find their rank
  let currentUserRank: {
    rank: number
    name: string
    image: string | null
    xp: number
  } | null = null

  if (currentUserId && !topUserIds.has(currentUserId)) {
    const currentUser = await db.user.findUnique({
      where: { id: currentUserId },
      select: { id: true, name: true, image: true, xp: true },
    })

    if (currentUser) {
      // Count how many users have more XP to determine rank
      const usersAbove = await db.user.count({
        where: { xp: { gt: currentUser.xp } },
      })

      currentUserRank = {
        rank: usersAbove + 1,
        name: currentUser.name ?? "Anonymous",
        image: currentUser.image,
        xp: currentUser.xp,
      }
    }
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Trophy className="size-6 text-yellow-500" />
            <CardTitle className="text-2xl font-bold">Leaderboard</CardTitle>
          </div>
          <CardDescription>Top learners this week</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex flex-col gap-2">
            {topUsers.map((user, index) => (
              <LeaderboardItem
                key={user.id}
                rank={index + 1}
                name={user.name ?? "Anonymous"}
                image={user.image}
                xp={user.xp}
                isCurrentUser={user.id === currentUserId}
                maxXp={maxXp}
              />
            ))}

            {topUsers.length === 0 && (
              <p className="py-8 text-center text-muted-foreground">
                No learners yet. Start learning to claim the top spot!
              </p>
            )}

            {/* Show current user's rank if not in top 20 */}
            {currentUserRank && (
              <>
                <div className="flex items-center justify-center py-2">
                  <span className="text-lg tracking-widest text-muted-foreground">
                    ...
                  </span>
                </div>
                <LeaderboardItem
                  rank={currentUserRank.rank}
                  name={currentUserRank.name}
                  image={currentUserRank.image}
                  xp={currentUserRank.xp}
                  isCurrentUser
                  maxXp={maxXp}
                />
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
