'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Menu, LifeBuoy } from 'lucide-react'
import { NavItems } from './NavItems'
import { userNavLinks } from '@/constants/nav'

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    // This header is only visible on mobile (md:hidden)
    <header className="fixed top-0 z-40 flex h-16 w-full items-center justify-between border-b bg-slate-800 px-6 text-primary-foreground md:hidden">
      <Link href="/" className="text-2xl font-bold">
        News Aggregator
      </Link>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="shrink-0">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="flex flex-col p-0">
          {/* Accessibility: Add Header, Title, and Description */}
          <SheetHeader>
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <SheetDescription className="sr-only">
              Select an option to navigate the application or logout.
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto py-2">
            <NavItems
              links={userNavLinks}
              onLinkClick={() => setIsOpen(false)}
            />
          </div>

          {/* Footer / Help Section in Sheet */}
          <div className="mt-auto border-t p-4">
            <div className="mb-2 text-center">
              <p className="text-sm font-medium">Need help?</p>
            </div>
            <SheetClose asChild>
              <Button variant="outline" className="w-full">
                <LifeBuoy className="mr-2 h-4 w-4" />
                Contact Team
              </Button>
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
