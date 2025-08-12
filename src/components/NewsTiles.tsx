import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function NewsTiles() {
  const news = [
    { name: 'a' },
    { name: 'b' },
    { name: 'c' },
    { name: 'd' },
    { name: 'e' },
    { name: 'f' },
    { name: 'g' },
  ]

  return (
    <div className="mx-10 flex flex-wrap gap-3">
      {news.map((nw) => {
        return (
          <Card key={nw.name} className="w-80">
            <CardHeader>
              <CardTitle>{nw.name}</CardTitle>
              <CardDescription>Card Description</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Card Content</p>
            </CardContent>
            <CardFooter>
              <p>Card Footer</p>
            </CardFooter>
          </Card>
        )
      })}
    </div>
  )
}
