import './globals.css'
import { Inter } from 'next/font/google'
import { Toaster } from 'sonner'
import { DesktopSidebar } from '@/components/DesktopSidebar'
import { MobileNav } from '@/components/MobileNav'
import { DesktopNavbar } from '@/components/DesktopNavbar'

const inter = Inter({ subsets: ['latin'] })

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={(inter.className, 'flex min-h-screen w-full flex-col')}>
        {/* Always render DesktopNavbar, it will hide itself on mobile via its own classes */}
        <DesktopNavbar />

        <div className="flex flex-1">
          {/* Always render DesktopSidebar, it hides itself on mobile */}
          <DesktopSidebar />

          {/* Flex-col structure for MobileNav + Main Content */}
          <div className="flex flex-1 flex-col md:ml-64">
            <MobileNav />
            <main className="mt-16 flex-1 overflow-y-auto bg-muted/40 p-4 md:p-6 lg:p-8">
              {children}
            </main>
          </div>
        </div>
        <Toaster />
      </body>
    </html>
  )
}
