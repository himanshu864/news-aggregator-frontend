'use client'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { NavItems } from './NavItems'
import { userNavLinks } from '@/constants/nav'
import { LifeBuoy } from 'lucide-react'

export function DesktopSidebar() {
  return (
    // Still fixed, but add top padding (pt-16 assuming h-16 navbar)
    <aside className="fixed left-0 top-0 z-40 hidden h-screen border-r bg-background pt-16 md:flex md:w-64 md:flex-col">
      {/* Navigation Items - Allow scrolling if content exceeds height */}
      <div className="flex-1 overflow-y-auto py-2">
        <NavItems links={userNavLinks} />
      </div>

      <Separator />

      {/* Footer / Help Section */}
      <div className="mt-auto p-4">
        <div className="mb-2 text-center">
          <p className="text-sm font-medium">Need help?</p>
        </div>
        <Button variant="outline" className="w-full">
          <LifeBuoy className="mr-2 h-4 w-4" />
          Contact Team
        </Button>
      </div>
    </aside>
  )
}
