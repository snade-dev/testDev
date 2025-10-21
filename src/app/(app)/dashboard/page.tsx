import { ProgressWidgets } from "@/components/dashboard/ProgressWidgets";
import { Leaderboard } from "@/components/dashboard/Leaderboard";
import { PersonalizedLearning } from "@/components/dashboard/PersonalizedLearning";
import { mockUser } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">
          Bonjour, {mockUser.name.split(' ')[0]}!
        </h1>
        <p className="text-muted-foreground">
          Bienvenue sur votre tableau de bord. Prêt à relever de nouveaux défis?
        </p>
      </div>

      <ProgressWidgets />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Leaderboard />
        </div>
        <div className="lg:col-span-1">
            <PersonalizedLearning />
        </div>
      </div>
    </div>
  );
}
