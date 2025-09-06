"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { DashboardWidget } from "@/components/dashboard-widget"
import { RoyaltyDistributionForm } from "@/components/royalty-distribution-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Coins, DollarSign, TrendingUp, Users, Calendar, Music, BarChart3, ArrowUpRight } from "lucide-react"
import { dataStore } from "@/lib/data-store"
import Image from "next/image"

export default function ArtistDashboard() {
  const [artist, setArtist] = useState(dataStore.getArtistById("artist-1"))
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    // Refresh artist data when component mounts or refreshKey changes
    setArtist(dataStore.getArtistById("artist-1"))
  }, [refreshKey])

  const handleDistributionComplete = () => {
    setRefreshKey((prev) => prev + 1)
  }

  if (!artist) {
    return <div>Artist not found</div>
  }

  const tokensInCirculation = artist.totalSupply - artist.availableSupply
  const circulationPercentage = (tokensInCirculation / artist.totalSupply) * 100
  const totalRevenue = tokensInCirculation * artist.tokenPrice
  const averageRoyaltyPerDistribution = artist.totalRoyaltiesDistributed / Math.max(1, 3) // Assuming 3 distributions

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container py-8">
        {/* Artist Header */}
        <div className="flex items-start gap-6 mb-8">
          <div className="relative">
            <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-[#0080FF]/20">
              <Image
                src={artist.profileImage || "/placeholder.svg"}
                alt={artist.name}
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-[#80FF00] text-black text-xs font-bold px-2 py-1 rounded-full">
              ARTIST
            </div>
          </div>

          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{artist.name}</h1>
            <p className="text-muted-foreground text-pretty mb-4">{artist.bio}</p>

            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-sm">
                ${artist.tokenSymbol}
              </Badge>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                Launched {new Date(artist.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>

          <Button className="bg-[#0080FF] hover:bg-[#0080FF]/90 text-white">
            <Music className="h-4 w-4 mr-2" />
            View Public Profile
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <DashboardWidget
            title="Token Price"
            value={`$${artist.tokenPrice}`}
            subtitle="Current market price"
            icon={DollarSign}
            accentColor="#0080FF"
          >
            <div className="flex items-center gap-1 text-xs text-[#80FF00]">
              <ArrowUpRight className="h-3 w-3" />
              +5.2% this week
            </div>
          </DashboardWidget>

          <DashboardWidget
            title="Tokens in Circulation"
            value={tokensInCirculation.toLocaleString()}
            subtitle={`${circulationPercentage.toFixed(1)}% of total supply`}
            icon={Coins}
            accentColor="#FF0080"
          >
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-[#FF0080] h-2 rounded-full transition-all duration-300"
                style={{ width: `${circulationPercentage}%` }}
              />
            </div>
          </DashboardWidget>

          <DashboardWidget
            title="Total Revenue"
            value={`$${totalRevenue.toLocaleString()}`}
            subtitle="From token sales"
            icon={TrendingUp}
            accentColor="#80FF00"
          >
            <div className="flex items-center gap-1 text-xs text-[#80FF00]">
              <ArrowUpRight className="h-3 w-3" />
              +12.8% this month
            </div>
          </DashboardWidget>

          <DashboardWidget
            title="Royalties Distributed"
            value={`$${artist.totalRoyaltiesDistributed}`}
            subtitle={`~$${averageRoyaltyPerDistribution.toFixed(0)} per distribution`}
            icon={Users}
            accentColor="#0080FF"
          >
            <div className="text-xs text-muted-foreground">3 distributions total</div>
          </DashboardWidget>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Royalty Distribution Form */}
          <div className="lg:col-span-1">
            <RoyaltyDistributionForm artistId={artist.id} onDistributionComplete={handleDistributionComplete} />
          </div>

          {/* Recent Activity & Analytics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Token Performance Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-[#0080FF]" />
                  Token Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">Chart visualization coming soon</p>
                    <p className="text-sm text-muted-foreground">Track your token price and volume over time</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Transactions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#80FF00]/20 rounded-full flex items-center justify-center">
                        <DollarSign className="h-4 w-4 text-[#80FF00]" />
                      </div>
                      <div>
                        <div className="font-medium">Royalty Distribution</div>
                        <div className="text-sm text-muted-foreground">Distributed to token holders</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">$50.00</div>
                      <div className="text-sm text-muted-foreground">2 hours ago</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#0080FF]/20 rounded-full flex items-center justify-center">
                        <Coins className="h-4 w-4 text-[#0080FF]" />
                      </div>
                      <div>
                        <div className="font-medium">Token Purchase</div>
                        <div className="text-sm text-muted-foreground">25 tokens bought by fan</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">$125.00</div>
                      <div className="text-sm text-muted-foreground">1 day ago</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#FF0080]/20 rounded-full flex items-center justify-center">
                        <TrendingUp className="h-4 w-4 text-[#FF0080]" />
                      </div>
                      <div>
                        <div className="font-medium">Price Update</div>
                        <div className="text-sm text-muted-foreground">Token price increased</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-[#80FF00]">+5.2%</div>
                      <div className="text-sm text-muted-foreground">3 days ago</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
