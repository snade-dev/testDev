
import { mockCoursesForAdmin } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Video, HelpCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CourseDetailPage({ params }: { params: { courseId: string } }) {
  const course = mockCoursesForAdmin.find((c) => c.id === params.courseId);

  if (!course) {
    notFound();
  }

  const getCourseIcon = (type: string) => {
    switch (type) {
      case "PDF":
        return <FileText className="h-12 w-12 text-primary" />;
      case "Vidéo":
        return <Video className="h-12 w-12 text-primary" />;
      case "Quiz":
        return <HelpCircle className="h-12 w-12 text-primary" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
        <div>
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/learning">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Retour aux cours
                </Link>
            </Button>
            <h1 className="text-4xl font-bold font-headline">{course.title}</h1>
            <p className="text-muted-foreground mt-2">Par {course.author} - Créé le {new Date(course.createdAt).toLocaleDateString()}</p>
        </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
                <CardTitle>Contenu du cours</CardTitle>
                <CardDescription>{course.description}</CardDescription>
            </div>
            <Badge variant="secondary">{course.type}</Badge>
          </div>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted bg-muted/20 p-12 text-center">
                <div className="rounded-full bg-primary/10 p-4">
                    {getCourseIcon(course.type)}
                </div>
                <h3 className="text-xl font-semibold">Contenu {course.type}</h3>
                <p className="text-muted-foreground max-w-md">
                    Le contenu de ce cours sera affiché ici. Pour l'instant, ceci est une représentation visuelle du type de contenu.
                </p>
                <Button>
                    {course.type === 'Vidéo' ? 'Lancer la vidéo' : 'Ouvrir le document'}
                </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
