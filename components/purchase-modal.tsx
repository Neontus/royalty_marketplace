"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Coins, DollarSign, TrendingUp, AlertCircle, CheckCircle2, Wallet } from "lucide-react"
import type { Artist } from "@/lib/types"
import { dataStore } from "@/lib/data-store"

interface PurchaseModalProps {
  artist: Artist | null
  isOpen: boolean
  onClose: () => void
  onPurchaseComplete: () => void
}

export function PurchaseModal({ artist, isOpen, onClose, onPurchaseComplete }: PurchaseModalProps) {
  const [quantity, setQuantity] = useState("")
  const [isPurchasing, setIsPurchasing] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleClose = () => {
    setQuantity("")
    setMessage(null)
    setIsPurchasing(false)
    onClose()
  }

  const handlePurchase = async () => {
    if (!artist || !quantity || Number.parseInt(quantity) <= 0) {
      setMessage({ type: "error", text: "Please enter a valid quantity" })
      return
    }

    const purchaseQuantity = Number.parseInt(quantity)

    if (purchaseQuantity > artist.availableSupply) {
      setMessage({ type: "error", text: `Only ${artist.availableSupply} tokens available` })
      return
    }

    setIsPurchasing(true)
    setMessage(null)

    try {
      // Simulate transaction processing delay
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const result = dataStore.purchaseTokens(artist.id, purchaseQuantity)

      if (result.success) {
        setMessage({ type: "success", text: result.message })
        onPurchaseComplete()

        // Auto-close after success
        setTimeout(() => {
          handleClose()
        }, 2000)
      } else {
        setMessage({ type: "error", text: result.message })
      }
    } catch (error) {
      setMessage({ type: "error", text: "Purchase failed. Please try again." })
    } finally {
      setIsPurchasing(false)
    }
  }

  if (!artist) return null

  const purchaseQuantity = quantity ? Number.parseInt(quantity) : 0
  const totalCost = purchaseQuantity * artist.tokenPrice
  const estimatedRoyaltyYield = (totalCost * 0.08).toFixed(2) // 8% estimated annual yield

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Coins className="h-5 w-5 text-[#0080FF]" />
            Buy Fan Tokens
          </DialogTitle>
          <DialogDescription>Invest in {artist.name} and earn royalties from their success</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Artist Info */}
          <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
            <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-border">
              <Image
                src={artist.profileImage || "/placeholder.svg"}
                alt={artist.name}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{artist.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-xs">
                  ${artist.tokenSymbol}
                </Badge>
                <span className="text-sm text-muted-foreground">${artist.tokenPrice} per token</span>
              </div>
            </div>
          </div>

          {/* Purchase Form */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="quantity">Number of Tokens</Label>
              <Input
                id="quantity"
                type="number"
                placeholder="Enter quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                min="1"
                max={artist.availableSupply}
                disabled={isPurchasing}
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Available: {artist.availableSupply.toLocaleString()}</span>
                <span>Max purchase: {Math.min(artist.availableSupply, 100)}</span>
              </div>
            </div>

            {/* Purchase Summary */}
            {purchaseQuantity > 0 && (
              <div className="p-4 bg-muted/30 rounded-lg space-y-3">
                <h4 className="font-medium">Purchase Summary</h4>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Tokens</span>
                    <span>{purchaseQuantity.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Price per token</span>
                    <span>${artist.tokenPrice}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium">
                    <span>Total Cost</span>
                    <span className="text-[#0080FF]">${totalCost.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground bg-[#80FF00]/10 p-2 rounded">
                  <TrendingUp className="h-3 w-3 text-[#80FF00]" />
                  <span>Estimated annual royalty yield: ~${estimatedRoyaltyYield}</span>
                </div>
              </div>
            )}
          </div>

          {/* Messages */}
          {message && (
            <Alert className={message.type === "success" ? "border-[#80FF00]" : "border-red-500"}>
              {message.type === "success" ? (
                <CheckCircle2 className="h-4 w-4 text-[#80FF00]" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-500" />
              )}
              <AlertDescription>{message.text}</AlertDescription>
            </Alert>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleClose} disabled={isPurchasing} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button
              onClick={handlePurchase}
              disabled={isPurchasing || !quantity || Number.parseInt(quantity) <= 0}
              className="flex-1 bg-[#0080FF] hover:bg-[#0080FF]/90 text-white"
            >
              {isPurchasing ? (
                <>
                  <Wallet className="h-4 w-4 mr-2 animate-pulse" />
                  Processing...
                </>
              ) : (
                <>
                  <DollarSign className="h-4 w-4 mr-2" />
                  Buy ${totalCost.toFixed(2)}
                </>
              )}
            </Button>
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-muted-foreground text-center">
            Fan tokens are speculative investments. Royalty payments depend on artist performance and are not
            guaranteed.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
