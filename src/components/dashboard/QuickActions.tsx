import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Utensils, QrCode, Ticket, Camera } from "lucide-react";

export function QuickActions() {
    return (
        <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
                <Link href="/menu" className="flex-1">
                    <Button variant="outline" className="w-full h-24 flex flex-col gap-2 text-lg shadow-sm hover:border-primary/50 bg-white active:scale-95 transition-transform">
                        <div className="p-2 bg-primary/10 rounded-full text-primary">
                            <Utensils className="h-6 w-6" />
                        </div>
                        Order Food
                    </Button>
                </Link>
                <Link href="/hunt" className="flex-1">
                    <Button variant="outline" className="w-full h-24 flex flex-col gap-2 text-lg shadow-sm hover:border-primary/50 bg-white active:scale-95 transition-transform">
                        <div className="p-2 bg-blue-50 rounded-full text-blue-600">
                            <QrCode className="h-6 w-6" />
                        </div>
                        Dog Dollar Hunt
                    </Button>
                </Link>
            </div>

            <Link href="/scan" className="block">
                <Button className="w-full h-16 text-lg font-bold gap-2 shadow-md bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white border-0 active:scale-95 transition-transform">
                    <Camera className="h-5 w-5" />
                    Snap-to-Earn Receipt
                </Button>
            </Link>
        </div>
    );
}
