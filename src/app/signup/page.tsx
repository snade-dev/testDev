import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Logo } from "@/components/icons"

export default function SignupPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
         <div className="absolute top-4 left-4">
            <Button asChild variant="ghost">
                <Link href="/">
                    &larr; Accueil
                </Link>
            </Button>
        </div>
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <Logo className="h-12 w-12"/>
            </div>
          <CardTitle className="text-2xl font-headline">Créer un compte</CardTitle>
          <CardDescription>
            Rejoignez la communauté pour commencer à apprendre en vous amusant.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4">
            <div className="grid gap-2">
                <Label htmlFor="full-name">Nom complet</Label>
                <Input id="full-name" placeholder="Prénom Nom" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input id="password" type="password" />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="role">Je suis un(e)</Label>
                <Select>
                    <SelectTrigger id="role">
                        <SelectValue placeholder="Sélectionnez votre rôle" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="student">Élève/Étudiant</SelectItem>
                        <SelectItem value="teacher">Enseignant/Professionnel</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <Button type="submit" className="w-full" asChild>
                <Link href="/dashboard">Créer mon compte</Link>
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            Vous avez déjà un compte?{" "}
            <Link href="/login" className="underline">
              Se connecter
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
