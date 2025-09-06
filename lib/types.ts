export interface Artist {
  id: string
  name: string
  profileImage: string
  bio: string
  tokenSymbol: string
  tokenPrice: number
  totalSupply: number
  availableSupply: number
  totalRoyaltiesDistributed: number
  createdAt: string
}

export interface Token {
  id: string
  artistId: string
  symbol: string
  name: string
  price: number
  totalSupply: number
  availableSupply: number
}

export interface UserHolding {
  id: string
  userId: string
  artistId: string
  tokenSymbol: string
  quantity: number
  averagePurchasePrice: number
  totalRoyaltiesEarned: number
  purchaseDate: string
}

export interface Transaction {
  id: string
  userId: string
  artistId: string
  type: "purchase" | "royalty"
  tokenSymbol: string
  quantity: number
  pricePerToken: number
  totalAmount: number
  timestamp: string
}

export interface RoyaltyDistribution {
  id: string
  artistId: string
  totalAmount: number
  perTokenAmount: number
  distributionDate: string
  recipients: {
    userId: string
    quantity: number
    amount: number
  }[]
}

export interface User {
  id: string
  name: string
  email: string
  type: "fan" | "artist"
  profileImage?: string
}
