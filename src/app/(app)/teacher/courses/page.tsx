import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Upload } from "lucide-react"

export default function TeacherCoursesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Espace Enseignant</h1>
        <p className="text-muted-foreground">
          Partagez vos connaissances en ajoutant des cours, des documents et des quiz.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Ajouter une nouvelle ressource</CardTitle>
          <CardDescription>
            Remplissez le formulaire ci-dessous pour publier votre contenu.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="title">Titre de la ressource</Label>
              <Input id="title" placeholder="Ex: Introduction à la photosynthèse" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Décrivez brièvement votre ressource..." />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                    <Label htmlFor="pdf-upload">Document PDF</Label>
                    <Input id="pdf-upload" type="file" accept=".pdf" />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="video-upload">Vidéo</Label>
                    <Input id="video-upload" type="file" accept="video/*" />
                </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4">
                <Button className="w-full md:w-auto">
                    <Upload className="mr-2 h-4 w-4" />
                    Publier la ressource
                </Button>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <div className="h-px flex-1 bg-border"></div>
                    <span>OU</span>
                    <div className="h-px flex-1 bg-border"></div>
                </div>
                <Button variant="outline" className="w-full md:w-auto">
                    Créer un nouveau Quiz
                </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
