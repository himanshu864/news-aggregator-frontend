'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { NavLink } from '@/constants/nav'

interface NavItemsProps {
  links: NavLink[]
  onLinkClick?: () => void // Optional: Callback for mobile sheet closing
}

export function NavItems({ links, onLinkClick }: NavItemsProps) {
  return (
    <nav className="flex flex-col gap-1 px-2">
      {links.map((link) => {
        return (
          <Button
            key={link.href}
            asChild
            variant="ghost"
            size="sm" // Smaller buttons often look better in sidebars
            className="w-full justify-start text-left"
            onClick={onLinkClick} // Close sheet on click
          >
            <Link href={link.href} className="flex items-center gap-3">
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          </Button>
        )
      })}
    </nav>
  )
}
