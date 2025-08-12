import Link from 'next/link'
import { AlertTriangle } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md text-center shadow-lg">
        <CardHeader>
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
            <AlertTriangle className="h-8 w-8 text-destructive" />
          </div>
          <CardTitle className="text-3xl font-bold tracking-tight">
            404 - Page Not Found
          </CardTitle>
          <CardDescription className="text-lg text-muted-foreground">
            Oops! Looks like you&apos;ve ventured into uncharted territory.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            The page you were looking for doesn&apos;t seem to exist. It might
            have been moved, deleted, or perhaps the URL was mistyped.
          </p>
        </CardContent>
        <CardFooter className="flex justify-center">
          <Button asChild>
            <Link href="/dashboard">Go Back Home</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
