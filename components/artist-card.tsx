"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Artist } from "@/lib/types"

interface ArtistCardProps {
  artist: Artist
  onPurchase: (artistId: string) => void
}

export function ArtistCard({ artist, onPurchase }: ArtistCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const availabilityPercentage = (artist.availableSupply / artist.totalSupply) * 100
  const getAvailabilityColor = () => {
    if (availabilityPercentage > 50) return "bg-[#80FF00]"
    if (availabilityPercentage > 20) return "bg-[#FF0080]"
    return "bg-red-500"
  }

  return (
    <Card
      className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-0 shadow-sm"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-border">
              <Image
                src={artist.profileImage || "/placeholder.svg"}
                alt={artist.name}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            <div
              className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full ${getAvailabilityColor()} border-2 border-background`}
            />
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg text-balance leading-tight mb-1">{artist.name}</h3>
            <p className="text-sm text-muted-foreground text-pretty mb-3 line-clamp-2">{artist.bio}</p>

            <div className="flex items-center gap-2 mb-3">
              <Badge variant="secondary" className="text-xs font-medium">
                ${artist.tokenSymbol}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {artist.availableSupply.toLocaleString()} / {artist.totalSupply.toLocaleString()} available
              </span>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="px-6 pb-6 pt-0 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-[#0080FF]">${artist.tokenPrice}</span>
          <span className="text-xs text-muted-foreground">per token</span>
        </div>

        <Button
          onClick={() => onPurchase(artist.id)}
          className={`transition-all duration-200 ${
            isHovered
              ? "bg-[#FF0080] hover:bg-[#FF0080]/90 text-white"
              : "bg-[#0080FF] hover:bg-[#0080FF]/90 text-white"
          }`}
          disabled={artist.availableSupply === 0}
        >
          {artist.availableSupply === 0 ? "Sold Out" : "Buy Tokens"}
        </Button>
      </CardFooter>
    </Card>
  )
}
