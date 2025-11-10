"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { PlusCircle, Trash2, Upload, X } from "lucide-react"
import { useFieldArray, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useToast } from "@/hooks/use-toast"

const chapterSchema = z.object({
  title: z.string().min(1, "Le titre du chapitre est requis."),
  content: z.string().min(1, "Le contenu est requis."),
  videoUrl: z.string().url("Veuillez entrer une URL valide.").optional().or(z.literal('')),
  files: z.any().optional(),
})

const courseSchema = z.object({
  title: z.string().min(1, "Le titre du cours est requis."),
  description: z.string().min(1, "La description est requise."),
  chapters: z.array(chapterSchema).min(1, "Un cours doit avoir au moins un chapitre."),
})

type CourseFormValues = z.infer<typeof courseSchema>

export default function TeacherCoursesPage() {
  const { toast } = useToast()

  const form = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      title: "",
      description: "",
      chapters: [{ title: "", content: "", videoUrl: "" }],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "chapters",
  })

  const onSubmit = (data: CourseFormValues) => {
    console.log(data)
    toast({
      title: "Cours publié avec succès!",
      description: `Le cours "${data.title}" a été créé.`,
    })
    form.reset()
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Espace Enseignant</h1>
        <p className="text-muted-foreground">
          Créez et gérez vos cours, chapitres et ressources.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Créer un nouveau cours</CardTitle>
          <CardDescription>
            Remplissez les informations ci-dessous pour créer un cours.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Titre du cours</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: Introduction à la Biologie" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Introduction / Description du cours</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Décrivez brièvement le contenu et les objectifs du cours..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div>
                <Label className="text-lg font-medium">Chapitres</Label>
                 {fields.map((field, index) => (
                  <Card key={field.id} className="mt-4 p-4 space-y-4 relative">
                     <div className="flex justify-between items-center mb-2">
                        <h4 className="font-semibold text-md">Chapitre {index + 1}</h4>
                         {fields.length > 1 && (
                            <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} className="text-destructive hover:text-destructive hover:bg-destructive/10">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        )}
                    </div>
                    <FormField
                      control={form.control}
                      name={`chapters.${index}.title`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Titre du chapitre</FormLabel>
                          <FormControl>
                            <Input placeholder="Ex: La Cellule" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name={`chapters.${index}.content`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Contenu du chapitre (Texte)</FormLabel>
                          <FormControl>
                            <Textarea rows={5} placeholder="Rédigez le contenu textuel de votre chapitre ici..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name={`chapters.${index}.videoUrl`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Lien de la vidéo (Optionnel)</FormLabel>
                          <FormControl>
                            <Input placeholder="https://www.youtube.com/watch?v=..." {...field} />
                          </FormControl>
                           <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name={`chapters.${index}.files`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Fichier(s) à joindre (Optionnel)</FormLabel>
                          <FormControl>
                            <Input type="file" multiple {...form.register(`chapters.${index}.files`)} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </Card>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => append({ title: "", content: "", videoUrl: "" })}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Ajouter un chapitre
                </Button>
              </div>
              
              <div className="flex justify-end">
                <Button type="submit">
                  <Upload className="mr-2 h-4 w-4" />
                  Publier le cours
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
