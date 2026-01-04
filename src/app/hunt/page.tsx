import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Map, Trophy, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { startHunt } from "@/lib/actions"; // We'll client-side wrap this or use form
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function HuntPage() {
    const session = await getSession();
    if (!session) redirect("/account");

    const hunts = await prisma.hunt.findMany({
        include: {
            checkpoints: true,
            progress: {
                where: { userId: session.user.id, status: "IN_PROGRESS" }
            }
        }
    });

    return (
        <div className="p-4 pb-20 max-w-2xl mx-auto space-y-6">
            <div className="bg-blue-900 -mx-4 -mt-4 p-8 text-white mb-6">
                <h1 className="text-3xl font-bold mb-2">Costco Treasure Hunt</h1>
                <p className="opacity-90">Find hidden items, scan codes, earn big rewards.</p>
            </div>

            <div className="space-y-4">
                {hunts.map((hunt: any) => {
                    const activeRun = hunt.progress[0];
                    const total = hunt.checkpoints.length;
                    const current = activeRun ? activeRun.currentStep : 0;
                    const progress = (current / total) * 100;

                    return (
                        <Card key={hunt.id} className="overflow-hidden">
                            <CardHeader className="bg-muted/10 pb-4">
                                <div className="flex justify-between items-start">
                                    <CardTitle className="text-xl">{hunt.title}</CardTitle>
                                    {activeRun && <Badge>In Progress</Badge>}
                                </div>
                                <p className="text-muted-foreground">{hunt.description}</p>
                            </CardHeader>
                            <CardContent className="py-4">
                                <div className="flex items-center gap-4 text-sm font-medium mb-3">
                                    <div className="flex items-center gap-1">
                                        <Map className="h-4 w-4" />
                                        <span>{hunt.checkpoints.length} Checkpoints</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-yellow-600">
                                        <Trophy className="h-4 w-4" />
                                        <span>50 Dog Dollars</span>
                                    </div>
                                </div>
                                {activeRun && (
                                    <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                                        <div className="bg-blue-600 h-full transition-all" style={{ width: `${progress}%` }} />
                                    </div>
                                )}
                            </CardContent>
                            <CardFooter className="bg-muted/5 flex gap-2">
                                {activeRun ? (
                                    <Link href={`/hunt/${hunt.id}`} className="w-full">
                                        <Button className="w-full gap-2">
                                            Continue Hunt <ArrowRight className="h-4 w-4" />
                                        </Button>
                                    </Link>
                                ) : (
                                    <form action={async () => {
                                        "use server";
                                        await startHunt(hunt.id);
                                        redirect(`/hunt/${hunt.id}`);
                                    }} className="w-full">
                                        <Button className="w-full" variant="outline">Start Adventure</Button>
                                    </form>
                                )}
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
