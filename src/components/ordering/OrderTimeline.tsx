"use client";

import { CheckCircle2, Circle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface OrderTimelineProps {
    status: string; // PLACED, PREPARING, READY, PICKED_UP
}

const STEPS = [
    { id: "PLACED", label: "Placed" },
    { id: "PREPARING", label: "Preparing" },
    { id: "READY", label: "Ready for Pickup" },
    { id: "PICKED_UP", label: "Picked Up" },
];

export function OrderTimeline({ status }: OrderTimelineProps) {
    const currentIndex = STEPS.findIndex((s) => s.id === status);
    const isCancelled = status === "CANCELLED";

    if (isCancelled) return <div className="text-destructive font-bold text-center">Order Cancelled</div>;

    return (
        <div className="relative flex flex-col items-start md:flex-row md:items-center justify-between w-full p-4">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-[28px] left-8 right-8 h-1 bg-muted -z-10" />

            {STEPS.map((step, index) => {
                const isCompleted = index <= currentIndex;
                const isCurrent = index === currentIndex;

                return (
                    <div key={step.id} className="flex md:flex-col items-center gap-4 md:gap-2 w-full md:w-auto mb-4 md:mb-0">
                        {/* Connecting Line (Mobile) */}
                        {index !== STEPS.length - 1 && (
                            <div className={cn(
                                "md:hidden absolute left-[27px] w-0.5 bg-muted -z-10",
                                "h-full top-4"
                            )} />
                        )}

                        <div
                            className={cn(
                                "flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all bg-background z-10",
                                isCompleted ? "border-primary text-primary" : "border-muted text-muted-foreground",
                                isCurrent && "ring-4 ring-primary/20 scale-110"
                            )}
                        >
                            {isCompleted ? <CheckCircle2 className="w-5 h-5 fill-primary/10" /> : <Circle className="w-5 h-5" />}
                        </div>
                        <span
                            className={cn(
                                "text-sm font-medium",
                                isCurrent ? "text-foreground font-bold" : "text-muted-foreground"
                            )}
                        >
                            {step.label}
                        </span>
                    </div>
                );
            })}
        </div>
    );
}
