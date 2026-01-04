"use client";

// Client component for interaction
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { RewardProgress } from "@/components/rewards/RewardProgress";
import { Ticket, Clock, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import { redeemReward } from "@/lib/actions";
import { toast } from "sonner";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RewardsPageClient({ user }: { user: any }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [activeCoupon, setActiveCoupon] = useState<string | null>(null);

    const handleRedeem = async (cost: number) => {
        setLoading(true);
        try {
            const result = await redeemReward(cost);
            if (result.success) {
                toast.success("Reward Redeemed!", { description: `- ${cost} Dog Dollars` });
                setActiveCoupon(result.code || "ERROR");
                router.refresh(); // Refresh to update balance
            } else {
                toast.error(result.message);
            }
        } catch (e) {
            toast.error("Redemption failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto p-4 pb-20 space-y-6">
            <h1 className="text-2xl font-bold flex items-center gap-2">
                <Coins className="h-6 w-6 text-yellow-500" />
                Dog Dollars
            </h1>

            <Card className="border-t-4 border-t-yellow-500 shadow-md">
                <CardContent className="pt-6">
                    <div className="flex justify-between items-end mb-4">
                        <div>
                            <p className="text-sm text-muted-foreground font-medium">Current Balance</p>
                            <p className="text-4xl font-bold">{user.points} <span className="text-lg text-muted-foreground">DD</span></p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-muted-foreground">Next Reward</p>
                            <p className="font-semibold text-primary">Free Hot Dog</p>
                        </div>
                    </div>
                    {/* Reuse existing progress bar visually or simplified */}
                    <div className="h-4 bg-muted rounded-full overflow-hidden">
                        <div
                            className="h-full bg-yellow-500 transition-all duration-500"
                            style={{ width: `${Math.min((user.points / 100) * 100, 100)}%` }}
                        />
                    </div>
                    <p className="text-xs text-center text-muted-foreground mt-2">
                        {100 - user.points > 0 ? `${100 - user.points} DD until next reward` : "You have enough for a reward!"}
                    </p>
                </CardContent>
            </Card>

            {activeCoupon && (
                <div className="animate-in zoom-in slide-in-from-top-4 mb-6">
                    <Card className="bg-gradient-to-r from-yellow-100 to-orange-100 border-orange-300 border-2 border-dashed">
                        <CardHeader className="text-center pb-2">
                            <CardTitle className="text-orange-900">Reward Unlocked!</CardTitle>
                            <CardDescription className="text-orange-800">Show this code at checkout</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-mono font-bold text-center spacing-2 bg-white/50 p-4 rounded-xl border border-orange-200 text-orange-950">
                                {activeCoupon}
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button variant="ghost" onClick={() => setActiveCoupon(null)} className="w-full text-xs text-muted-foreground">
                                Close
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            )}

            <div className="space-y-6">
                <div>
                    <h2 className="text-xl font-bold mb-4">Marketplace</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Hot Dog Item */}
                        <Card className="hover:border-primary/50 transition-colors group cursor-pointer" onClick={() => handleRedeem(100)}>
                            <div className="aspect-video bg-muted relative overflow-hidden">
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
                                <div className="absolute top-2 right-2">
                                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 font-bold shadow-sm">
                                        100 DD
                                    </Badge>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                                    <p className="text-white font-bold">Hot Dog Combo</p>
                                    <p className="text-white/80 text-xs">Food Court</p>
                                </div>
                            </div>
                            <CardFooter className="p-3">
                                <Button
                                    className="w-full"
                                    size="sm"
                                    disabled={user.points < 100 || loading}
                                >
                                    {loading ? "Processing..." : "Redeem"}
                                </Button>
                            </CardFooter>
                        </Card>

                        {/* Pizza Item */}
                        <Card className="hover:border-primary/50 transition-colors group cursor-pointer opacity-75">
                            <div className="aspect-video bg-muted relative overflow-hidden">
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
                                <div className="absolute top-2 right-2">
                                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 font-bold shadow-sm">
                                        500 DD
                                    </Badge>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                                    <p className="text-white font-bold">Whole Pizza</p>
                                    <p className="text-white/80 text-xs">Food Court</p>
                                </div>
                            </div>
                            <CardFooter className="p-3">
                                <Button className="w-full" size="sm" variant="outline" disabled>
                                    Insufficient Funds
                                </Button>
                            </CardFooter>
                        </Card>

                        {/* Mystery Item */}
                        <Card className="hover:border-primary/50 transition-colors group cursor-pointer border-dashed">
                            <div className="aspect-video bg-muted/30 flex items-center justify-center relative">
                                <span className="text-4xl">🎁</span>
                                <div className="absolute top-2 right-2">
                                    <Badge variant="secondary" className="bg-purple-100 text-purple-800 font-bold shadow-sm">
                                        ??? DD
                                    </Badge>
                                </div>
                            </div>
                            <CardFooter className="p-3">
                                <p className="text-xs text-center w-full text-muted-foreground">Executive Exclusive Drop</p>
                            </CardFooter>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Badge({ children, variant, className }: any) {
    return (
        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${variant === 'secondary' ? 'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80' : 'text-foreground'} ${className}`}>
            {children}
        </span>
    )
}
