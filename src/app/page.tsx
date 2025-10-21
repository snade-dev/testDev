import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AppHeader } from '@/components/layout/Header';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle, Gamepad2, GraduationCap, Upload, Users, Award } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: <GraduationCap className="h-10 w-10 text-primary" />,
    title: 'Quiz & Challenges',
    description: 'Testez vos connaissances avec des quiz interactifs et des challenges stimulants.',
    image: PlaceHolderImages.find(p => p.id === 'feature-quiz'),
  },
  {
    icon: <Gamepad2 className="h-10 w-10 text-primary" />,
    title: 'Mini-Jeux Éducatifs',
    description: 'Apprenez de nouveaux concepts de manière ludique grâce à notre collection de jeux.',
    image: PlaceHolderImages.find(p => p.id === 'feature-games'),
  },
  {
    icon: <Upload className="h-10 w-10 text-primary" />,
    title: 'Ressources Pédagogiques',
    description: 'Accédez à des cours, vidéos et documents partagés par les meilleurs enseignants.',
    image: PlaceHolderImages.find(p => p.id === 'feature-resources'),
  },
  {
    icon: <Award className="h-10 w-10 text-primary" />,
    title: 'Suivi de Progression',
    description: 'Gagnez des points, collectionnez des badges et grimpez dans le classement.',
    image: PlaceHolderImages.find(p => p.id === 'feature-progress'),
  },
];

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-students');
  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main className="flex-1">
        <section className="relative w-full py-20 md:py-32 lg:py-40 bg-card">
          <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold tracking-tight text-foreground">
                MaliBots EdTech:
                <br />
                <span className="text-primary">Apprendre en s’amusant.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto md:mx-0">
                Une plateforme éducative et fun pour les élèves et enseignants au Mali. Relevez des défis, jouez à des jeux et progressez à votre rythme.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button asChild size="lg" className="font-bold">
                  <Link href="/signup">Commencer l'aventure</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="font-bold">
                  <Link href="/login">Se connecter</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 md:h-auto rounded-lg overflow-hidden shadow-2xl">
                {heroImage && (
                    <Image
                        src={heroImage.imageUrl}
                        alt={heroImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={heroImage.imageHint}
                        priority
                    />
                )}
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="space-y-4 text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">Fonctionnalités Clés</h2>
              <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
                Tout ce dont vous avez besoin pour une expérience d'apprentissage complète et engageante.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature) => (
                <Card key={feature.title} className="flex flex-col items-center text-center p-6 hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="p-0">
                    <div className="bg-primary/10 p-4 rounded-full mb-4">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 mt-2">
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-card border-t">
        <div className="container mx-auto px-4 md:px-6 py-6 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MaliBots EdTech. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
