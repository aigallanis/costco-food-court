"use client";

import Link from "next/link";
import { ShoppingCart, Search, Menu as MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function TopHeader({ user }: { user?: { name: string } }) {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
            <div className="container flex h-16 items-center justify-between px-4">
                {/* Left: Logo & Menu Toggle */}
                <div className="flex items-center gap-4 md:hidden">
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <MenuIcon className="h-6 w-6" />
                    </Button>
                    <Link href="/" className="flex items-center gap-2">
                        <div className="bg-primary text-primary-foreground font-bold px-2 py-1 text-xl tracking-tight rounded-sm rotate-[-2deg]">
                            Costco
                        </div>
                        <span className="font-semibold text-lg hidden sm:inline-block">Food Court</span>
                    </Link>
                </div>

                {/* Center: Search (Desktop) */}
                <div className="hidden md:flex flex-1 max-w-md mx-8">
                    <div className="relative w-full">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search menu, deals, items..."
                            className="w-full bg-muted pl-9"
                        />
                    </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon">
                        <Search className="h-5 w-5 md:hidden" />
                    </Button>
                    <Link href="/cart">
                        <Button variant="ghost" size="icon" className="relative">
                            <ShoppingCart className="h-5 w-5" />
                            {/* In real app connect to store count */}
                        </Button>
                    </Link>
                    <div className="hidden md:flex items-center gap-4 ml-2 pl-2 border-l">
                        <Link href="/account" className="text-sm font-medium hover:underline">
                            {user ? `Hi, ${user.name.split(' ')[0]}` : "Sign In / Register"}
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
