import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { mockUser, mockBadges } from "@/lib/mock-data"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export function ProgressWidgets() {
    const nextLevelPoints = Math.ceil(mockUser.points / 1000) * 1000 + 500;
    const progressPercentage = (mockUser.points % 1000) / 10;

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">Points Totaux</CardTitle>
                <CardDescription>Votre score sur la plateforme.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-4xl font-bold text-primary">{mockUser.points.toLocaleString()}</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">Prochain Niveau</CardTitle>
                <CardDescription>Plus que {nextLevelPoints - mockUser.points} points pour le prochain niveau !</CardDescription>
            </CardHeader>
            <CardContent>
                <Progress value={progressPercentage} className="mb-2"/>
                <div className="text-sm text-muted-foreground flex justify-between">
                    <span>Niveau {Math.floor(mockUser.points / 1000)}</span>
                    <span>{nextLevelPoints.toLocaleString()} pts</span>
                </div>
            </CardContent>
        </Card>
        <Card className="md:col-span-2 lg:col-span-1">
            <CardHeader>
                <CardTitle className="text-lg">Mes Badges</CardTitle>
                <CardDescription>Vos récompenses et accomplissements.</CardDescription>
            </CardHeader>
            <CardContent>
                <TooltipProvider>
                    <div className="flex flex-wrap gap-4">
                        {mockBadges.slice(0, 5).map(badge => (
                            <Tooltip key={badge.id}>
                                <TooltipTrigger>
                                    <div className="p-3 bg-secondary rounded-full text-accent">
                                        <badge.icon className="h-6 w-6"/>
                                    </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p className="font-semibold">{badge.name}</p>
                                    <p className="text-sm text-muted-foreground">{badge.description}</p>
                                </TooltipContent>
                            </Tooltip>
                        ))}
                    </div>
                </TooltipProvider>
            </CardContent>
        </Card>
    </div>
  )
}
