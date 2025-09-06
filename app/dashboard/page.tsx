"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { DashboardWidget } from "@/components/dashboard-widget"
import { HoldingCard } from "@/components/holding-card"
import { TransactionHistory } from "@/components/transaction-history"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wallet, DollarSign, TrendingUp, Coins, ArrowUpRight, PieChart, Target } from "lucide-react"
import { dataStore } from "@/lib/data-store"
import { currentUser } from "@/lib/mock-data"
import Link from "next/link"

export default function FanDashboard() {
  const [holdings, setHoldings] = useState(dataStore.getUserHoldings(currentUser.id))
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    // Refresh holdings when component mounts or refreshKey changes
    setHoldings(dataStore.getUserHoldings(currentUser.id))
  }, [refreshKey])

  // Calculate portfolio metrics
  const totalInvested = holdings.reduce((sum, holding) => {
    return sum + holding.quantity * holding.averagePurchasePrice
  }, 0)

  const currentPortfolioValue = holdings.reduce((sum, holding) => {
    const artist = dataStore.getArtistById(holding.artistId)
    return sum + holding.quantity * (artist?.tokenPrice || 0)
  }, 0)

  const totalRoyaltiesEarned = holdings.reduce((sum, holding) => {
    return sum + holding.totalRoyaltiesEarned
  }, 0)

  const unrealizedGains = currentPortfolioValue - totalInvested
  const unrealizedGainsPercentage = totalInvested > 0 ? (unrealizedGains / totalInvested) * 100 : 0
  const isPortfolioPositive = unrealizedGains >= 0

  const totalTokens = holdings.reduce((sum, holding) => sum + holding.quantity, 0)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Portfolio</h1>
            <p className="text-muted-foreground">Track your fan token investments and earnings</p>
          </div>
          <Link href="/">
            <Button className="bg-[#0080FF] hover:bg-[#0080FF]/90 text-white">
              <Coins className="h-4 w-4 mr-2" />
              Buy More Tokens
            </Button>
          </Link>
        </div>

        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <DashboardWidget
            title="Portfolio Value"
            value={`$${currentPortfolioValue.toFixed(2)}`}
            subtitle={`${totalTokens} tokens across ${holdings.length} artists`}
            icon={Wallet}
            accentColor="#0080FF"
          >
            <div
              className={`flex items-center gap-1 text-xs ${isPortfolioPositive ? "text-[#80FF00]" : "text-red-500"}`}
            >
              {isPortfolioPositive ? (
                <ArrowUpRight className="h-3 w-3" />
              ) : (
                <TrendingUp className="h-3 w-3 rotate-180" />
              )}
              {isPortfolioPositive ? "+" : ""}${unrealizedGains.toFixed(2)} ({unrealizedGainsPercentage.toFixed(1)}%)
            </div>
          </DashboardWidget>

          <DashboardWidget
            title="Total Invested"
            value={`$${totalInvested.toFixed(2)}`}
            subtitle="Initial investment amount"
            icon={DollarSign}
            accentColor="#FF0080"
          >
            <div className="text-xs text-muted-foreground">
              Avg. ${totalTokens > 0 ? (totalInvested / totalTokens).toFixed(2) : "0"} per token
            </div>
          </DashboardWidget>

          <DashboardWidget
            title="Royalties Earned"
            value={`$${totalRoyaltiesEarned.toFixed(2)}`}
            subtitle="Passive income from holdings"
            icon={TrendingUp}
            accentColor="#80FF00"
          >
            <div className="flex items-center gap-1 text-xs text-[#80FF00]">
              <ArrowUpRight className="h-3 w-3" />+
              {((totalRoyaltiesEarned / Math.max(totalInvested, 1)) * 100).toFixed(1)}% yield
            </div>
          </DashboardWidget>

          <DashboardWidget
            title="Artists Supported"
            value={holdings.length}
            subtitle={`${holdings.length} different creators`}
            icon={Target}
            accentColor="#0080FF"
          >
            <div className="text-xs text-muted-foreground">Diversified portfolio</div>
          </DashboardWidget>
        </div>

        {/* Main Content */}
        {holdings.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <PieChart className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-xl font-semibold mb-2">Start Your Fan Token Journey</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Discover amazing artists and invest in their success. Buy fan tokens to earn royalties and support your
                favorite creators.
              </p>
              <Link href="/">
                <Button className="bg-[#0080FF] hover:bg-[#0080FF]/90 text-white">
                  <Coins className="h-4 w-4 mr-2" />
                  Explore Marketplace
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Holdings */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold">My Holdings</h2>
                <Badge variant="secondary" className="text-sm">
                  {holdings.length} {holdings.length === 1 ? "Artist" : "Artists"}
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {holdings.map((holding) => {
                  const artist = dataStore.getArtistById(holding.artistId)
                  if (!artist) return null

                  return <HoldingCard key={holding.id} holding={holding} artist={artist} />
                })}
              </div>
            </div>

            {/* Transaction History */}
            <div className="lg:col-span-1">
              <TransactionHistory userId={currentUser.id} />
            </div>
          </div>
        )}

        {/* Portfolio Insights */}
        {holdings.length > 0 && (
          <div className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-[#FF0080]" />
                  Portfolio Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold text-[#0080FF] mb-1">
                      {((totalRoyaltiesEarned / Math.max(totalInvested, 1)) * 100).toFixed(1)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Total Yield</div>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold text-[#FF0080] mb-1">
                      ${(totalRoyaltiesEarned / Math.max(holdings.length, 1)).toFixed(2)}
                    </div>
                    <div className="text-sm text-muted-foreground">Avg. per Artist</div>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold text-[#80FF00] mb-1">
                      {Math.max(...holdings.map((h) => h.quantity)).toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">Largest Holding</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
