"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { currentUser } from "@/lib/mock-data"

export function Navigation() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#0080FF] to-[#FF0080] flex items-center justify-center">
              <span className="text-white font-bold text-sm">FT</span>
            </div>
            <span className="font-bold text-xl">FanTokens</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-[#0080FF] transition-colors">
              Marketplace
            </Link>
            <Link href="/dashboard" className="text-sm font-medium hover:text-[#0080FF] transition-colors">
              My Holdings
            </Link>
            <Link href="/artist" className="text-sm font-medium hover:text-[#0080FF] transition-colors">
              Artist Dashboard
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            className="hidden sm:flex border-[#0080FF] text-[#0080FF] hover:bg-[#0080FF] hover:text-white bg-transparent"
          >
            Connect Wallet
          </Button>

          <Avatar className="h-8 w-8">
            <AvatarImage src={currentUser.profileImage || "/placeholder.svg"} alt={currentUser.name} />
            <AvatarFallback className="bg-[#80FF00] text-black text-xs font-medium">
              {currentUser.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </nav>
  )
}
