import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, QrCode } from "lucide-react";

interface MembershipCardProps {
    name: string;
    tier: "STANDARD" | "EXECUTIVE";
    points: number;
}

export function MembershipCard({ name, tier, points }: MembershipCardProps) {
    const isExecutive = tier === "EXECUTIVE";

    return (
        <Card className="overflow-hidden border-none shadow-xl bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white relative rounded-2xl">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djZoLTZ2LTZoNnptMC0xMnY2aC02di02aDZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
            <div className="absolute top-0 right-0 p-4 opacity-5">
                <Star className="h-48 w-48" />
            </div>
            <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
                <CardTitle className="text-sm font-semibold uppercase tracking-widest opacity-70">
                    Digital Membership
                </CardTitle>
                {isExecutive && (
                    <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30 border border-yellow-400/30 backdrop-blur-sm">
                        <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                        Executive
                    </Badge>
                )}
            </CardHeader>
            <CardContent className="relative z-10">
                <div className="mt-6 flex justify-between items-end">
                    <div>
                        <p className="text-xs uppercase tracking-widest opacity-60 mb-1">Dog Dollars Balance</p>
                        <p className="text-4xl font-bold font-mono tracking-tight">{points} <span className="text-lg opacity-60">DD</span></p>
                    </div>
                    <div className="bg-white p-2 rounded-xl shadow-lg">
                        <QrCode className="h-14 w-14 text-blue-900" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
