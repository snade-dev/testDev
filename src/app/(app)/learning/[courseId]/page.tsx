
import { mockCoursesForAdmin } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, BookText, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function CourseDetailPage({ params }: { params: { courseId: string } }) {
  const course = mockCoursesForAdmin.find((c) => c.id === params.courseId);

  if (!course) {
    notFound();
  }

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
            <p className="text-muted-foreground mt-2">Par {course.author}</p>
             <div className="flex flex-wrap gap-2 mt-2">
                <Badge variant="secondary">{course.type}</Badge>
            </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Introduction</CardTitle>
                    </CardHeader>
                    <CardContent className="prose max-w-none dark:prose-invert">
                        <p>{course.description}</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Chapitres du cours</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Accordion type="single" collapsible className="w-full">
                            {course.chapters.map((chapter, index) => (
                                <AccordionItem value={`item-${index}`} key={chapter.id}>
                                    <AccordionTrigger className="text-lg font-semibold">
                                        <div className="flex items-center gap-4">
                                            {chapter.videoUrl && <Video className="h-5 w-5 text-primary" />}
                                            {!chapter.videoUrl && <BookText className="h-5 w-5 text-primary" />}
                                            <span>{chapter.title}</span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-4">
                                        {chapter.videoUrl && (
                                            <div className="aspect-video w-full rounded-lg overflow-hidden bg-muted">
                                                <iframe 
                                                    src={chapter.videoUrl}
                                                    title="YouTube video player" 
                                                    frameBorder="0" 
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                                                    allowFullScreen
                                                    className="w-full h-full"
                                                ></iframe>
                                            </div>
                                        )}
                                        <div className="prose max-w-none dark:prose-invert">
                                            <p>{chapter.content}</p>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                         {course.chapters.length === 0 && (
                            <p className="text-muted-foreground text-center py-4">
                                Le contenu de ce cours est en cours de préparation.
                            </p>
                        )}
                    </CardContent>
                </Card>
            </div>

            <div className="lg:col-span-1">
                 <Card>
                    <CardHeader>
                        <CardTitle>À propos de ce cours</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <p className="text-sm"><strong>Auteur :</strong> {course.author}</p>
                        <p className="text-sm"><strong>Date de création :</strong> {new Date(course.createdAt).toLocaleDateString()}</p>
                        <p className="text-sm"><strong>Type :</strong> {course.type}</p>
                        <p className="text-sm"><strong>Chapitres :</strong> {course.chapters.length}</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
}
