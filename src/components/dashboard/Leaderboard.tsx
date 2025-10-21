import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { mockLeaderboard } from "@/lib/mock-data"
import { Crown } from "lucide-react"

export function Leaderboard() {
  return (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline text-2xl">Classement</CardTitle>
            <CardDescription>Voyez où vous vous situez par rapport aux autres apprenants.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-16">Rang</TableHead>
                        <TableHead>Apprenant</TableHead>
                        <TableHead className="text-right">Points</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {mockLeaderboard.map(user => (
                        <TableRow key={user.id} className={user.id === 'user-123' ? 'bg-primary/10' : ''}>
                            <TableCell className="font-medium text-lg text-center">
                                {user.rank === 1 ? <Crown className="w-6 h-6 text-yellow-500 inline"/> : user.rank}
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-10 w-10">
                                        <AvatarImage src={user.avatarUrl} alt={user.name}/>
                                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <span className="font-medium">{user.name} {user.id === 'user-123' && '(Vous)'}</span>
                                </div>
                            </TableCell>
                            <TableCell className="text-right font-semibold text-primary">{user.points.toLocaleString()}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
  )
}
