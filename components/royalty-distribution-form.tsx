"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { DollarSign, Users, Send } from "lucide-react"
import { dataStore } from "@/lib/data-store"

interface RoyaltyDistributionFormProps {
  artistId: string
  onDistributionComplete: () => void
}

export function RoyaltyDistributionForm({ artistId, onDistributionComplete }: RoyaltyDistributionFormProps) {
  const [amount, setAmount] = useState("")
  const [isDistributing, setIsDistributing] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const artist = dataStore.getArtistById(artistId)
  const holdersCount = dataStore.getUserHoldings("user-1").filter((h) => h.artistId === artistId).length

  const handleDistribute = async () => {
    if (!amount || Number.parseFloat(amount) <= 0) {
      setMessage({ type: "error", text: "Please enter a valid amount" })
      return
    }

    setIsDistributing(true)
    setMessage(null)

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const result = dataStore.distributeRoyalties(artistId, Number.parseFloat(amount))

      if (result.success) {
        setMessage({ type: "success", text: result.message })
        setAmount("")
        onDistributionComplete()
      } else {
        setMessage({ type: "error", text: result.message })
      }
    } catch (error) {
      setMessage({ type: "error", text: "Distribution failed. Please try again." })
    } finally {
      setIsDistributing(false)
    }
  }

  if (!artist) return null

  const tokensInCirculation = artist.totalSupply - artist.availableSupply
  const perTokenAmount = amount ? (Number.parseFloat(amount) / tokensInCirculation).toFixed(4) : "0"

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Send className="h-5 w-5 text-[#FF0080]" />
          Distribute Royalties
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
            <Users className="h-4 w-4 text-[#0080FF]" />
            <div>
              <div className="text-sm font-medium">{tokensInCirculation.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Tokens in Circulation</div>
            </div>
          </div>
          <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
            <DollarSign className="h-4 w-4 text-[#80FF00]" />
            <div>
              <div className="text-sm font-medium">${perTokenAmount}</div>
              <div className="text-xs text-muted-foreground">Per Token</div>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="amount">Total Amount (USDC)</Label>
          <Input
            id="amount"
            type="number"
            placeholder="Enter amount to distribute"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0"
            step="0.01"
          />
        </div>

        {message && (
          <Alert className={message.type === "success" ? "border-[#80FF00]" : "border-red-500"}>
            <AlertDescription>{message.text}</AlertDescription>
          </Alert>
        )}

        <Button
          onClick={handleDistribute}
          disabled={isDistributing || !amount || Number.parseFloat(amount) <= 0}
          className="w-full bg-[#FF0080] hover:bg-[#FF0080]/90 text-white"
        >
          {isDistributing ? "Distributing..." : `Distribute $${amount || "0"} USDC`}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          This will distribute royalties proportionally to all {artist.tokenSymbol} token holders
        </p>
      </CardContent>
    </Card>
  )
}
