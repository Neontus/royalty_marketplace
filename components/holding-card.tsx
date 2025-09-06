"use client"

import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, DollarSign, Coins, ArrowUpRight } from "lucide-react"
import type { UserHolding, Artist } from "@/lib/types"

interface HoldingCardProps {
  holding: UserHolding
  artist: Artist
}

export function HoldingCard({ holding, artist }: HoldingCardProps) {
  const currentValue = holding.quantity * artist.tokenPrice
  const totalInvested = holding.quantity * holding.averagePurchasePrice
  const unrealizedGains = currentValue - totalInvested
  const unrealizedGainsPercentage = ((unrealizedGains / totalInvested) * 100).toFixed(1)
  const isPositive = unrealizedGains >= 0

  return (
    <Card className="transition-all duration-200 hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-border">
              <Image
                src={artist.profileImage || "/placeholder.svg"}
                alt={artist.name}
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <CardTitle className="text-lg">{artist.name}</CardTitle>
              <Badge variant="secondary" className="text-xs">
                ${holding.tokenSymbol}
              </Badge>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-[#0080FF]">{holding.quantity}</div>
            <div className="text-xs text-muted-foreground">tokens</div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Value Overview */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <DollarSign className="h-3 w-3" />
              Current Value
            </div>
            <div className="font-semibold">${currentValue.toFixed(2)}</div>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Coins className="h-3 w-3" />
              Avg. Buy Price
            </div>
            <div className="font-semibold">${holding.averagePurchasePrice.toFixed(2)}</div>
          </div>
        </div>

        {/* Performance */}
        <div className="p-3 bg-muted/30 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Unrealized P&L</span>
            <div
              className={`flex items-center gap-1 text-sm font-medium ${isPositive ? "text-[#80FF00]" : "text-red-500"}`}
            >
              {isPositive ? <ArrowUpRight className="h-3 w-3" /> : <TrendingUp className="h-3 w-3 rotate-180" />}
              {isPositive ? "+" : ""}${unrealizedGains.toFixed(2)} ({unrealizedGainsPercentage}%)
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Royalties Earned</span>
            <span className="text-sm font-medium text-[#FF0080]">+${holding.totalRoyaltiesEarned.toFixed(2)}</span>
          </div>
        </div>

        {/* Action Button */}
        <Button variant="outline" size="sm" className="w-full bg-transparent">
          View Details
        </Button>
      </CardContent>
    </Card>
  )
}
