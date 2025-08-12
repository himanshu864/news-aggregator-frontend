'use client' // Error components must be Client Components

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Terminal } from 'lucide-react'
import Link from 'next/link'
import { toast } from 'sonner'

export default function UserRouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    toast.error(error.message)
  }, [error])

  return (
    <div className="container mx-auto flex h-screen flex-col items-center justify-center p-4">
      <Alert variant="destructive" className="max-w-lg">
        <Terminal className="h-4 w-4" />
        <AlertTitle>Something went wrong!</AlertTitle>
        <AlertDescription>
          {error.message ||
            'An unexpected error occurred while loading this page.'}
          {error.digest && (
            <p className="mt-2 text-xs text-muted-foreground">
              Error Digest: {error.digest}
            </p>
          )}
        </AlertDescription>
      </Alert>
      <div className="mt-4 flex gap-2">
        <Button onClick={() => reset()} variant="outline">
          Try again
        </Button>
        <Button>
          <Link href="/">Go Home</Link>
        </Button>
      </div>
    </div>
  )
}
