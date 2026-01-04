"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Utensils, QrCode, Camera, Trophy, Sparkles, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
    {
        title: "Welcome to Costco Food Court",
        description: "Your AI-powered digital companion for the best deal in town.",
        icon: Utensils,
        color: "text-blue-600",
        bg: "bg-blue-100"
    },
    {
        title: "AI Quick Order",
        description: "One tap to order your usual. AI learns your preferences and predicts wait times.",
        icon: Sparkles,
        color: "text-purple-600",
        bg: "bg-purple-100"
    },
    {
        title: "Smart Wait Times",
        description: "AI predicts exactly when your food will be ready based on real-time queue analysis.",
        icon: Clock,
        color: "text-indigo-600",
        bg: "bg-indigo-100"
    },
    {
        title: "Earn Dog Dollars",
        description: "Collect rewards with every order or snap a receipt photo with our AI Scanner.",
        icon: Trophy,
        color: "text-green-600",
        bg: "bg-green-100"
    },
    {
        title: "Snap-to-Earn",
        description: "AI Vision reads your physical receipts to instantly credit Dog Dollars to your account.",
        icon: Camera,
        color: "text-pink-600",
        bg: "bg-pink-100"
    }
];

export function OnboardingTutorial() {
    const [open, setOpen] = useState(false);
    const [step, setStep] = useState(0);

    useEffect(() => {
        // Check local storage
        const hasSeen = localStorage.getItem("costco-tutorial-seen-v1");
        if (!hasSeen) {
            // Small delay for better UX
            const timer = setTimeout(() => setOpen(true), 1000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleNext = () => {
        if (step < STEPS.length - 1) {
            setStep(step + 1);
        } else {
            handleClose();
        }
    };

    const handleClose = () => {
        setOpen(false);
        localStorage.setItem("costco-tutorial-seen-v1", "true");
    };

    const CurrentIcon = STEPS[step].icon;

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-md p-0 overflow-hidden border-none shadow-2xl rounded-2xl">
                <DialogTitle className="sr-only">Welcome Tutorial</DialogTitle>
                <div className="flex flex-col h-[450px]">
                    {/* Header Image / Color Area */}
                    <div className={cn("h-48 w-full flex items-center justify-center transition-colors duration-500", STEPS[step].bg)}>
                        <div className={cn("h-24 w-24 rounded-full bg-white/90 flex items-center justify-center shadow-lg animate-in zoom-in duration-300 transform transition-all", STEPS[step].color)}>
                            <CurrentIcon className="h-12 w-12" />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-8 flex flex-col items-center text-center justify-between bg-white">
                        <div key={step} className="space-y-4 animate-in slide-in-from-right duration-300">
                            <h2 className="text-2xl font-bold tracking-tight text-slate-900">{STEPS[step].title}</h2>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                {STEPS[step].description}
                            </p>
                        </div>

                        {/* Footer Controls */}
                        <div className="w-full space-y-4">
                            <div className="flex justify-center gap-2 mb-4">
                                {STEPS.map((_, i) => (
                                    <div
                                        key={i}
                                        className={cn("h-2 rounded-full transition-all duration-300",
                                            i === step ? "w-8 bg-black" : "w-2 bg-slate-200"
                                        )}
                                    />
                                ))}
                            </div>

                            <Button onClick={handleNext} className="w-full text-lg h-12 rounded-xl shadow-md transition-all active:scale-95">
                                {step === STEPS.length - 1 ? "Get Started" : "Next"}
                            </Button>

                            {step < STEPS.length - 1 && (
                                <button onClick={handleClose} className="text-xs text-muted-foreground hover:text-black font-medium transition-colors">
                                    Skip Tutorial
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}

function parseIcon(name: string) {
    return Trophy; // Fallback helper
}
