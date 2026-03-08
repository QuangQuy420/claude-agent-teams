"use client"

import { type LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatsCardProps {
  icon: LucideIcon
  label: string
  value: number | string
  color: string
}

export function StatsCard({ icon: Icon, label, value, color }: StatsCardProps) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-1 py-2">
        <Icon className={cn("size-6", color)} />
        <span className="text-2xl font-bold">{value}</span>
        <span className="text-xs text-muted-foreground">{label}</span>
      </CardContent>
    </Card>
  )
}
