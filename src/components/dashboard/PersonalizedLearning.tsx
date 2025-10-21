"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getPersonalizedLearningPath } from "@/lib/actions"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Lightbulb, Loader2, ServerCrash, CheckCircle } from "lucide-react"
import type { PersonalizedLearningPathOutput } from "@/ai/flows/personalized-learning-path"

export function PersonalizedLearning() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<PersonalizedLearningPathOutput | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async () => {
    setLoading(true)
    setError(null)
    setResult(null)
    const { data, error } = await getPersonalizedLearningPath()
    if (data) {
      setResult(data)
    } else {
      setError(error)
    }
    setLoading(false)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
            <div>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                <Lightbulb className="h-6 w-6 text-primary" />
                Parcours d'Apprentissage Personnalisé
                </CardTitle>
                <CardDescription>
                Laissez notre IA analyser vos résultats pour vous suggérer les prochaines étapes.
                </CardDescription>
            </div>
            <Button onClick={handleGenerate} disabled={loading}>
            {loading ? (
                <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyse...
                </>
            ) : (
                "Générer mon parcours"
            )}
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        {error && (
            <Alert variant="destructive">
                <ServerCrash className="h-4 w-4" />
                <AlertTitle>Erreur</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {result && (
            <Alert variant="default" className="bg-accent/50 border-accent">
                <CheckCircle className="h-4 w-4 text-accent-foreground" />
                <AlertTitle className="font-bold text-accent-foreground">Vos suggestions de parcours</AlertTitle>
                <AlertDescription className="mt-2">
                    <p className="font-semibold mb-2">{result.reasoning}</p>
                    <ul className="list-disc pl-5 space-y-1">
                        {result.suggestedPaths.map((path, index) => (
                            <li key={index}>{path}</li>
                        ))}
                    </ul>
                </AlertDescription>
            </Alert>
        )}
        {!loading && !result && !error && (
            <div className="text-center text-muted-foreground py-8">
                <p>Cliquez sur le bouton pour obtenir vos suggestions personnalisées.</p>
            </div>
        )}
      </CardContent>
    </Card>
  )
}
