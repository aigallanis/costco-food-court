"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Utensils, QrCode, ClipboardList, User } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
    { label: "Home", href: "/", icon: Home },
    { label: "Menu", href: "/menu", icon: Utensils },
    { label: "Scan & Hunt", href: "/hunt", icon: QrCode },
    { label: "Orders", href: "/orders", icon: ClipboardList },
    { label: "My Stuff", href: "/account", icon: User },
];

export function BottomNav() {
    const pathname = usePathname();

    return (
        <nav className="fixed bottom-0 left-0 right-0 border-t bg-background pb-[calc(env(safe-area-inset-bottom)+4px)] z-50 md:hidden block shadow-[0_-1px_3px_rgba(0,0,0,0.1)]">
            <div className="flex items-center justify-around h-16">
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex flex-col items-center justify-center w-full h-full space-y-1 transition-transform active:scale-90",
                                isActive
                                    ? "text-primary font-semibold"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <item.icon className={cn("h-6 w-6", isActive && "fill-current/10")} />
                            <span className="text-[10px] uppercase tracking-wide">{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
