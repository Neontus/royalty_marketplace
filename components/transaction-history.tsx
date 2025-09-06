"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Coins, Calendar } from "lucide-react"
import { dataStore } from "@/lib/data-store"

interface TransactionHistoryProps {
  userId: string
}

export function TransactionHistory({ userId }: TransactionHistoryProps) {
  const transactions = dataStore.getUserTransactions(userId)
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-[#0080FF]" />
          Transaction History
        </CardTitle>
      </CardHeader>
      <CardContent>
        {sortedTransactions.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Coins className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No transactions yet</p>
            <p className="text-sm">Start by purchasing some fan tokens!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {sortedTransactions.map((transaction) => {
              const artist = dataStore.getArtistById(transaction.artistId)
              const isPurchase = transaction.type === "purchase"
              const isRoyalty = transaction.type === "royalty"

              return (
                <div key={transaction.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isPurchase ? "bg-[#0080FF]/20" : "bg-[#80FF00]/20"
                      }`}
                    >
                      {isPurchase ? (
                        <Coins className="h-5 w-5 text-[#0080FF]" />
                      ) : (
                        <DollarSign className="h-5 w-5 text-[#80FF00]" />
                      )}
                    </div>
                    <div>
                      <div className="font-medium">{isPurchase ? "Token Purchase" : "Royalty Payment"}</div>
                      <div className="text-sm text-muted-foreground">
                        {artist?.name} • {transaction.quantity} ${transaction.tokenSymbol}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-medium ${isRoyalty ? "text-[#80FF00]" : ""}`}>
                      {isRoyalty ? "+" : ""}${transaction.totalAmount.toFixed(2)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(transaction.timestamp).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
