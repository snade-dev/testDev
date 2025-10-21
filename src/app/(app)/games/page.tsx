import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { mockGames } from "@/lib/mock-data"
import { Play } from "lucide-react"

export default function GamesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Mini-Jeux Éducatifs</h1>
        <p className="text-muted-foreground">
          Apprenez en vous amusant avec notre collection de jeux interactifs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockGames.map((game) => (
          <Card key={game.id} className="flex flex-col">
             <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                    <Image
                        src={game.thumbnailUrl}
                        alt={game.title}
                        fill
                        className="object-cover rounded-t-lg"
                        data-ai-hint={game.imageHint}
                    />
                </div>
            </CardHeader>
            <div className="flex flex-col flex-1 p-6">
                <CardTitle className="font-headline">{game.title}</CardTitle>
                <CardContent className="p-0 mt-4 flex-1">
                    <p className="text-sm">{game.description}</p>
                </CardContent>
                <CardFooter className="p-0 mt-4">
                    <Button asChild className="w-full">
                        <Link href="#">
                            Jouer
                            <Play className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardFooter>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
