"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Zap, Clock, ChevronRight } from "lucide-react";
import { getMyUsualOrder, predictWaitTime, UsualOrder } from "@/lib/ai";
import { useCartStore } from "@/lib/store";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function MyUsualOrder() {
    const [loading, setLoading] = useState(false);
    const { addItem } = useCartStore();
    const router = useRouter();

    const usual = getMyUsualOrder();
    const waitPrediction = predictWaitTime();

    if (!usual) return null;

    const totalPrice = usual.items.reduce((sum, i) => sum + (i.price * i.quantity), 0);

    const handleQuickOrder = () => {
        setLoading(true);
        // Add all items to cart (addItem auto-increments, so loop for quantity)
        usual.items.forEach(item => {
            for (let i = 0; i < item.quantity; i++) {
                addItem({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    category: "COMBO" // Default category for usual orders
                });
            }
        });

        toast.success("Your usual has been added to cart!");
        setTimeout(() => {
            setLoading(false);
            router.push("/cart");
        }, 500);
    };

    return (
        <Card className="overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white border-none shadow-xl">
            <CardContent className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="bg-white/20 p-1.5 rounded-full">
                            <Sparkles className="h-4 w-4" />
                        </div>
                        <span className="font-bold text-sm uppercase tracking-wider opacity-90">AI Quick Order</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs bg-white/20 px-2 py-1 rounded-full">
                        <Zap className="h-3 w-3" />
                        <span>Your Usual</span>
                    </div>
                </div>

                <div className="space-y-2">
                    {usual.items.map((item, i) => (
                        <div key={i} className="flex justify-between text-sm opacity-90">
                            <span>{item.quantity}x {item.name}</span>
                            <span>${item.price.toFixed(2)}</span>
                        </div>
                    ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/20">
                    <div>
                        <p className="text-2xl font-bold">${totalPrice.toFixed(2)}</p>
                        <p className="text-xs opacity-70 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {waitPrediction.message}
                        </p>
                    </div>
                    <Button
                        onClick={handleQuickOrder}
                        disabled={loading}
                        className="bg-white text-purple-700 hover:bg-white/90 font-bold shadow-lg px-6"
                    >
                        {loading ? "Adding..." : "Order Now"}
                        <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
