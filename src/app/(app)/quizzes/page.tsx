import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { mockQuizzes } from "@/lib/mock-data"
import { ArrowRight } from "lucide-react"

export default function QuizzesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Quiz & Challenges</h1>
        <p className="text-muted-foreground">
          Mettez vos connaissances à l'épreuve avec notre sélection de quiz.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockQuizzes.map((quiz) => (
          <Card key={quiz.id} className="flex flex-col">
            <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                    <Image
                        src={quiz.thumbnailUrl}
                        alt={quiz.title}
                        fill
                        className="object-cover rounded-t-lg"
                        data-ai-hint={quiz.imageHint}
                    />
                </div>
            </CardHeader>
            <div className="flex flex-col flex-1 p-6">
                <CardTitle className="font-headline">{quiz.title}</CardTitle>
                <CardDescription className="mt-2 text-sm text-muted-foreground">{quiz.subject}</CardDescription>
                <CardContent className="p-0 mt-4 flex-1">
                <p className="text-sm">{quiz.description}</p>
                </CardContent>
                <CardFooter className="p-0 mt-4">
                <Button asChild className="w-full">
                    <Link href={`/quizzes/${quiz.id}`}>
                    Commencer le quiz ({quiz.questionCount} questions)
                    <ArrowRight className="ml-2 h-4 w-4" />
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
