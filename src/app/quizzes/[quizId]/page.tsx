import { mockQuizzes } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, CheckCircle, XCircle } from "lucide-react";

export default function QuizDetailPage({ params }: { params: { quizId: string } }) {
  const quiz = mockQuizzes.find((q) => q.id === params.quizId);

  if (!quiz) {
    notFound();
  }

  return (
    <div className="space-y-8">
        <div>
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/quizzes">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Retour aux quiz
                </Link>
            </Button>
            <h1 className="text-4xl font-bold font-headline">{quiz.title}</h1>
            <p className="text-muted-foreground mt-2">{quiz.subject} - {quiz.questionCount} questions</p>
        </div>

      <Card>
        <CardHeader>
            <CardTitle>Question 1 sur {quiz.questionCount}</CardTitle>
            <CardDescription>Quelle est la capitale du Mali ?</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
                <CheckCircle className="mr-4 h-5 w-5 text-green-500" />
                Bamako
            </Button>
            <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
                 <XCircle className="mr-4 h-5 w-5 text-red-500" />
                Ségou
            </Button>
             <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
                Kayes
            </Button>
             <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
                Tombouctou
            </Button>

            <div className="flex justify-end pt-4">
                <Button>Question suivante</Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
