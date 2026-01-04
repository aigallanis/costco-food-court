"use client";

import { Progress } from "@/components/ui/progress";
import { Gift } from "lucide-react";

interface RewardProgressProps {
    points: number;
}

export function RewardProgress({ points }: RewardProgressProps) {
    const goal = 100;
    const progress = Math.min((points / goal) * 100, 100);
    const remaining = Math.max(goal - points, 0);

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-end">
                <div>
                    <span className="text-4xl font-bold block">{points}</span>
                    <span className="text-sm text-muted-foreground uppercase tracking-wide">Dog Dollars</span>
                </div>
                <div className="text-right">
                    <span className="text-sm font-medium text-muted-foreground">Next Reward</span>
                    <div className="flex items-center gap-1 text-primary font-bold">
                        <Gift className="h-4 w-4" />
                        <span>Free Hot Dog</span>
                    </div>
                </div>
            </div>

            <div className="relative pt-2">
                <Progress value={progress} className="h-4" />
                <div className="absolute top-0 right-0 text-xs font-bold bg-muted px-2 rounded-full -mt-2 border mr-[calc(100%-var(--radix-progress-value))] translate-x-1/2 hidden">
                    {progress.toFixed(0)}%
                </div>
            </div>

            <p className="text-sm text-muted-foreground text-center">
                {remaining > 0
                    ? `Earn ${remaining} more DD to unlock your next reward!`
                    : "You have a reward available!"}
            </p>
        </div>
    );
}
