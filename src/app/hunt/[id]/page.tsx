import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { submitScan } from "@/lib/actions";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QrCode, CheckCircle, MapPin, Search } from "lucide-react";
import { redirect } from "next/navigation";
import { toast } from "sonner"; // Server components can't toast directly, need client wrapper
// We'll make this a client component or mix
import { HuntControls } from "@/components/hunt/HuntControls";

export const dynamic = "force-dynamic";

export default async function HuntDetailPage({ params }: { params: { id: string } }) {
    const session = await getSession();
    if (!session) redirect("/account");

    const run = await prisma.huntProgress.findFirst({
        where: { userId: session.user.id, huntId: params.id },
        orderBy: { startedAt: 'desc' }, // Get the absolute latest run attempt
        include: { hunt: { include: { checkpoints: { orderBy: { orderIndex: 'asc' } } } } }
    });

    if (!run) return <div>No active hunt found. Please start one.</div>;

    const currentStepIndex = run.currentStep;
    const currentCheckpoint = run.hunt.checkpoints[currentStepIndex];
    // If status is COMPLETED or we ran out of checkpoints, it's done.
    const isComplete = run.status === "COMPLETED" || !currentCheckpoint;

    if (isComplete) {
        // Fetch fresh user data for the balance display
        const user = await prisma.user.findUnique({ where: { id: session.user.id } });

        return (
            <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center space-y-6 animate-in zoom-in">
                <div className="bg-yellow-100 p-6 rounded-full">
                    <Trophy className="h-20 w-20 text-yellow-600" />
                </div>
                <h1 className="text-3xl font-bold text-blue-900">Hunt Completed!</h1>
                <p className="text-lg text-muted-foreground">
                    You found all the items and earned 50 Dog Dollars.
                </p>
                <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm font-medium text-muted-foreground">Current Balance</p>
                    <p className="text-2xl font-bold text-yellow-600">{user?.points || 0} DD</p>
                </div>
                <Link href="/rewards">
                    <Button size="lg" className="font-bold">View Rewards</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="p-4 pb-20 max-w-lg mx-auto flex flex-col min-h-[80vh]">
            <header className="mb-6 text-center">
                <h1 className="text-xl font-bold text-muted-foreground uppercase tracking-widest text-xs mb-2">Checkpoint {currentStepIndex + 1} of {run.hunt.checkpoints.length}</h1>
                <h2 className="text-3xl font-bold">{currentCheckpoint.title}</h2>
            </header>

            <Card className="flex-1 flex flex-col overflow-hidden border-2 border-blue-100 shadow-xl">
                <div className="bg-blue-50/50 flex-1 flex items-center justify-center p-8 relative">
                    <MapPin className="h-32 w-32 text-blue-200 animate-pulse" />
                    <div className="absolute inset-0 border-[20px] border-black/5 opacity-20" /> {/* Viewfinder feel */}
                </div>
                <CardContent className="p-6 space-y-4">
                    <div className="flex items-start gap-4">
                        <Search className="h-6 w-6 text-primary mt-1" />
                        <div>
                            <h3 className="font-semibold text-lg mb-1">Clue</h3>
                            <p className="text-lg leading-relaxed">{currentCheckpoint.hint}</p>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="p-4 bg-muted/10">
                    <HuntControls huntId={params.id} secretCode={currentCheckpoint.secretCode} />
                </CardFooter>
            </Card>
        </div>
    );
}

import Link from "next/link";
import { Trophy } from "lucide-react";
