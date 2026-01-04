"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Utensils, QrCode, ClipboardList, User, LogOut, Ticket } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
    { label: "Dashboard", href: "/", icon: Home },
    { label: "Food Menu", href: "/menu", icon: Utensils },
    { label: "Scavenger Hunt", href: "/hunt", icon: QrCode },
    { label: "Rewards", href: "/rewards", icon: Ticket },
    { label: "My Orders", href: "/orders", icon: ClipboardList },
    { label: "Profile", href: "/account", icon: User },
];

export function SideNav() {
    const pathname = usePathname();

    return (
        <aside className="hidden md:flex flex-col w-64 border-r bg-card min-h-screen sticky top-0">
            <div className="p-6 border-b">
                <Link href="/" className="flex items-center gap-2">
                    <div className="bg-primary text-primary-foreground font-bold px-2 py-1 text-xl tracking-tight rounded-sm rotate-[-2deg]">
                        Costco
                    </div>
                    <span className="font-semibold text-lg">Food Court</span>
                </Link>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                                isActive
                                    ? "bg-primary/10 text-primary hover:bg-primary/15"
                                    : "text-muted-foreground"
                            )}
                        >
                            <item.icon className={cn("h-5 w-5", isActive && "text-primary")} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t">
                <div className="bg-muted/30 rounded-lg p-4 mb-4">
                    <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">My Warehouse</p>
                    <p className="text-sm font-bold">Seattle #001</p>
                    <p className="text-xs text-muted-foreground">Open until 8:30 PM</p>
                </div>
            </div>
        </aside>
    );
}
