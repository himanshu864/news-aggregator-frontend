'use client'
import {
  BriefcaseBusiness,
  FileText,
  LucideIcon,
  LayoutDashboard,
  FileCode2,
  User,
  File,
} from 'lucide-react'

// Define the structure for a single navigation link
export interface NavLink {
  href: string
  label: string
  icon: LucideIcon
}

// Define the structure for a collapsible navigation group
export interface NavGroup {
  title: string
  icon: LucideIcon
  links: NavLink[]
}

// Define the structure for the entire navigation (can be a mix of groups and single links)
export type NavItem = NavGroup | NavLink

export const userNavLinks: NavLink[] = [
  { href: '/top/business', label: 'Business', icon: LayoutDashboard },
  { href: '/top/general', label: 'General', icon: BriefcaseBusiness },
  { href: '/top/health', label: 'Health', icon: FileText },
  { href: '/top/science', label: 'Science', icon: File },
  { href: '/top/sports', label: 'Sports', icon: FileCode2 },
  { href: '/top/technology', label: 'Technology', icon: User },
]
// Helper function to check if an item is a NavGroup
export function isNavGroup(item: NavItem): item is NavGroup {
  return 'links' in item
}
