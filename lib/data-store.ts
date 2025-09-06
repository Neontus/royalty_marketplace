import type { Artist, UserHolding, Transaction, RoyaltyDistribution } from "./types"
import { mockArtists, mockUserHoldings, mockTransactions, currentUser } from "./mock-data"

// Simple in-memory data store for the demo
class DataStore {
  private artists: Artist[] = [...mockArtists]
  private holdings: UserHolding[] = [...mockUserHoldings]
  private transactions: Transaction[] = [...mockTransactions]
  private royaltyDistributions: RoyaltyDistribution[] = []

  // Artist methods
  getArtists(): Artist[] {
    return this.artists
  }

  getArtistById(id: string): Artist | undefined {
    return this.artists.find((artist) => artist.id === id)
  }

  // Holdings methods
  getUserHoldings(userId: string): UserHolding[] {
    return this.holdings.filter((holding) => holding.userId === userId)
  }

  addHolding(holding: UserHolding): void {
    const existingHolding = this.holdings.find((h) => h.userId === holding.userId && h.artistId === holding.artistId)

    if (existingHolding) {
      // Update existing holding
      const totalQuantity = existingHolding.quantity + holding.quantity
      const totalValue =
        existingHolding.quantity * existingHolding.averagePurchasePrice +
        holding.quantity * holding.averagePurchasePrice
      existingHolding.quantity = totalQuantity
      existingHolding.averagePurchasePrice = totalValue / totalQuantity
    } else {
      this.holdings.push(holding)
    }
  }

  // Transaction methods
  getUserTransactions(userId: string): Transaction[] {
    return this.transactions.filter((tx) => tx.userId === userId)
  }

  addTransaction(transaction: Transaction): void {
    this.transactions.push(transaction)
  }

  // Purchase simulation
  purchaseTokens(artistId: string, quantity: number): { success: boolean; message: string } {
    const artist = this.getArtistById(artistId)
    if (!artist) {
      return { success: false, message: "Artist not found" }
    }

    if (artist.availableSupply < quantity) {
      return { success: false, message: "Insufficient tokens available" }
    }

    // Update artist supply
    artist.availableSupply -= quantity

    // Create transaction
    const transaction: Transaction = {
      id: `tx-${Date.now()}`,
      userId: currentUser.id,
      artistId,
      type: "purchase",
      tokenSymbol: artist.tokenSymbol,
      quantity,
      pricePerToken: artist.tokenPrice,
      totalAmount: quantity * artist.tokenPrice,
      timestamp: new Date().toISOString(),
    }

    this.addTransaction(transaction)

    // Create or update holding
    const holding: UserHolding = {
      id: `holding-${Date.now()}`,
      userId: currentUser.id,
      artistId,
      tokenSymbol: artist.tokenSymbol,
      quantity,
      averagePurchasePrice: artist.tokenPrice,
      totalRoyaltiesEarned: 0,
      purchaseDate: new Date().toISOString(),
    }

    this.addHolding(holding)

    return { success: true, message: "Purchase successful!" }
  }

  // Royalty distribution simulation
  distributeRoyalties(artistId: string, totalAmount: number): { success: boolean; message: string } {
    const artist = this.getArtistById(artistId)
    if (!artist) {
      return { success: false, message: "Artist not found" }
    }

    const holdersOfThisToken = this.holdings.filter((h) => h.artistId === artistId)
    if (holdersOfThisToken.length === 0) {
      return { success: false, message: "No token holders found" }
    }

    const totalTokensHeld = holdersOfThisToken.reduce((sum, h) => sum + h.quantity, 0)
    const perTokenAmount = totalAmount / totalTokensHeld

    // Update artist's total distributed
    artist.totalRoyaltiesDistributed += totalAmount

    // Create royalty transactions and update holdings
    holdersOfThisToken.forEach((holding) => {
      const royaltyAmount = holding.quantity * perTokenAmount

      // Add royalty transaction
      const royaltyTransaction: Transaction = {
        id: `tx-royalty-${Date.now()}-${holding.userId}`,
        userId: holding.userId,
        artistId,
        type: "royalty",
        tokenSymbol: artist.tokenSymbol,
        quantity: holding.quantity,
        pricePerToken: perTokenAmount,
        totalAmount: royaltyAmount,
        timestamp: new Date().toISOString(),
      }

      this.addTransaction(royaltyTransaction)

      // Update holding's total royalties earned
      holding.totalRoyaltiesEarned += royaltyAmount
    })

    return { success: true, message: `Distributed ${totalAmount} USDC to ${holdersOfThisToken.length} holders` }
  }
}

export const dataStore = new DataStore()
