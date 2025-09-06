"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { ArtistCard } from "@/components/artist-card"
import { PurchaseModal } from "@/components/purchase-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, TrendingUp, Users, DollarSign } from "lucide-react"
import { mockArtists } from "@/lib/mock-data"
import { dataStore } from "@/lib/data-store"

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null)
  const [selectedArtist, setSelectedArtist] = useState<string | null>(null)
  const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const genres = ["Electronic", "Synthwave", "Indie Folk", "Hip-Hop", "Ambient", "Rock"]

  // Get fresh artist data on each render to reflect purchases
  const currentArtists = mockArtists
    .map((artist) => dataStore.getArtistById(artist.id))
    .filter(Boolean) as typeof mockArtists

  const filteredArtists = currentArtists.filter((artist) => {
    const matchesSearch =
      artist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artist.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artist.tokenSymbol.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesGenre = !selectedGenre || artist.bio.toLowerCase().includes(selectedGenre.toLowerCase())

    return matchesSearch && matchesGenre
  })

  const handlePurchase = (artistId: string) => {
    setSelectedArtist(artistId)
    setIsPurchaseModalOpen(true)
  }

  const handlePurchaseComplete = () => {
    setRefreshKey((prev) => prev + 1)
  }

  const handleClosePurchaseModal = () => {
    setIsPurchaseModalOpen(false)
    setSelectedArtist(null)
  }

  const totalMarketCap = currentArtists.reduce(
    (sum, artist) => sum + (artist.totalSupply - artist.availableSupply) * artist.tokenPrice,
    0,
  )

  const totalHolders = currentArtists.reduce(
    (sum, artist) => sum + Math.floor((artist.totalSupply - artist.availableSupply) / 10),
    0,
  )

  const selectedArtistData = selectedArtist ? dataStore.getArtistById(selectedArtist) : null

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-4">
            Invest in Your Favorite{" "}
            <span className="bg-gradient-to-r from-[#0080FF] via-[#FF0080] to-[#80FF00] bg-clip-text text-transparent">
              Artists
            </span>
          </h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto mb-8">
            Buy fan tokens to support artists and earn royalties from their success. Join the future of music
            investment.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-8">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-[#0080FF]/10">
                <DollarSign className="h-5 w-5 text-[#0080FF]" />
              </div>
              <div className="text-left">
                <div className="font-semibold">${totalMarketCap.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Market Cap</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-[#FF0080]/10">
                <Users className="h-5 w-5 text-[#FF0080]" />
              </div>
              <div className="text-left">
                <div className="font-semibold">{totalHolders.toLocaleString()}+</div>
                <div className="text-sm text-muted-foreground">Token Holders</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-[#80FF00]/10">
                <TrendingUp className="h-5 w-5 text-[#80FF00]" />
              </div>
              <div className="text-left">
                <div className="font-semibold">{currentArtists.length}</div>
                <div className="text-sm text-muted-foreground">Artists</div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search artists, genres, or tokens..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            <Button
              variant={selectedGenre === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedGenre(null)}
              className={selectedGenre === null ? "bg-[#0080FF] hover:bg-[#0080FF]/90" : ""}
            >
              All Genres
            </Button>
            {genres.map((genre) => (
              <Button
                key={genre}
                variant={selectedGenre === genre ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedGenre(selectedGenre === genre ? null : genre)}
                className={selectedGenre === genre ? "bg-[#0080FF] hover:bg-[#0080FF]/90" : ""}
              >
                {genre}
              </Button>
            ))}
          </div>
        </div>

        {/* Artists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArtists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} onPurchase={handlePurchase} />
          ))}
        </div>

        {filteredArtists.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No artists found matching your criteria.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setSelectedGenre(null)
              }}
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </main>

      <PurchaseModal
        artist={selectedArtistData}
        isOpen={isPurchaseModalOpen}
        onClose={handleClosePurchaseModal}
        onPurchaseComplete={handlePurchaseComplete}
      />
    </div>
  )
}
