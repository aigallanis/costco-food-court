"use client";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function CartSummary() {
    const count = useCartStore((state) => state.count());
    const total = useCartStore((state) => state.total());
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted || count === 0) return null;

    return (
        <div className="fixed bottom-20 left-4 right-4 z-40 md:right-8 md:left-auto md:bottom-8 md:w-96 animate-in slide-in-from-bottom-10 fade-in">
            <Link href="/cart">
                <Button className="w-full h-14 shadow-xl text-lg flex justify-between items-center px-6 rounded-full">
                    <div className="flex items-center gap-2">
                        <div className="bg-white/20 p-1.5 rounded-full">
                            <ShoppingCart className="h-5 w-5" />
                        </div>
                        <span>{count} items</span>
                    </div>
                    <span className="font-bold ml-auto">View Cart</span>
                    <span className="font-bold ml-4 bg-black/20 px-3 py-1 rounded-md min-w-[3rem] text-center">
                        ${total.toFixed(2)}
                    </span>
                </Button>
            </Link>
        </div>
    );
}
