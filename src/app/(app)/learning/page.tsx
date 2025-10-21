
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { mockCoursesForAdmin } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { PlayCircle, FileText } from "lucide-react";

export default function LearningPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Apprentissage</h1>
        <p className="text-muted-foreground">
          Explorez notre catalogue de cours pour approfondir vos connaissances.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCoursesForAdmin.filter(c => c.type !== 'Quiz').map((course) => (
          <Card key={course.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline">{course.title}</CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Par {course.author}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
                <p className="text-sm line-clamp-3">{course.description}</p>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
                <Badge variant={course.type === 'Vidéo' ? 'default' : course.type === 'Mixte' ? 'destructive' : 'secondary'}>{course.type}</Badge>
                <Button asChild size="sm">
                    <Link href={`/learning/${course.id}`}>
                        Commencer
                        {course.type === 'Vidéo' || course.type === 'Mixte' ? <PlayCircle className="ml-2 h-4 w-4" /> : <FileText className="ml-2 h-4 w-4" />}
                    </Link>
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
