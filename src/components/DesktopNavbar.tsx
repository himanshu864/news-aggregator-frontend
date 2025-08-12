'use client'

import Link from 'next/link'
import { Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function DesktopNavbar() {
  return (
    // This header is only visible on desktop (hidden md:flex)
    <header className="fixed top-0 z-50 hidden h-16 w-full items-center justify-between border-b bg-slate-800 px-6 text-primary-foreground md:flex">
      <Link href="/" className="text-2xl font-bold">
        News Aggregator
      </Link>
      <div className="flex w-full max-w-sm items-center gap-2">
        <Input type="text" placeholder="Search" />
        <Button type="submit" variant="secondary">
          <Search />
        </Button>
      </div>
    </header>
  )
}
