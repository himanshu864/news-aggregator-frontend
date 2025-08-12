'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

export default function RouteProgress() {
  const pathname = usePathname()
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(false)
  const prevPathname = useRef(pathname)

  useEffect(() => {
    if (prevPathname.current !== pathname) {
      setVisible(true)
      setProgress(0)

      const timer1 = setTimeout(() => setProgress(100), 50)
      const timer2 = setTimeout(() => setVisible(false), 500)

      prevPathname.current = pathname

      return () => {
        clearTimeout(timer1)
        clearTimeout(timer2)
      }
    }
  }, [pathname])

  if (!visible) return null

  return (
    <div className="fixed left-0 top-0 z-50 h-1 w-full">
      <div
        className="h-full bg-black"
        style={{ width: `${progress}%`, transition: 'width 0.4s ease-out' }}
      />
    </div>
  )
}
