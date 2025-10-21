
import { mockCoursesForAdmin } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export default function CourseDetailPage({ params }: { params: { courseId: string } }) {
  const course = mockCoursesForAdmin.find((c) => c.id === params.courseId);

  if (!course) {
    notFound();
  }

  const hasVideo = course.videoUrl;
  const hasTextContent = course.content;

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

        <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
                {hasVideo && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Vidéo du cours</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="aspect-video w-full rounded-lg overflow-hidden bg-muted">
                                <iframe 
                                    src={course.videoUrl}
                                    title="YouTube video player" 
                                    frameBorder="0" 
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                                    allowFullScreen
                                    className="w-full h-full"
                                ></iframe>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {hasTextContent && (
                     <Card>
                        <CardHeader>
                            <CardTitle>Contenu du cours</CardTitle>
                        </CardHeader>
                        <CardContent className="prose max-w-none dark:prose-invert">
                            <p>{course.content}</p>
                        </CardContent>
                    </Card>
                )}
            </div>

            <div className="lg:col-span-1">
                 <Card>
                    <CardHeader>
                        <CardTitle>À propos de ce cours</CardTitle>
                        <Separator className="my-2"/>
                        <CardDescription>{course.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                            <Badge variant="secondary">{course.type}</Badge>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
}
