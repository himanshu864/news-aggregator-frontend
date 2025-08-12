import { Loader2 } from 'lucide-react'

export default function Loading() {
  return (
    <div className="flex h-full items-center justify-center gap-2 text-gray-500">
      <Loader2 className="h-8 w-8 animate-spin" />
      Loading...
    </div>
  )
}
