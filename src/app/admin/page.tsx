import { prisma } from "@/lib/db";
import { resetDemo } from "@/lib/demo";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart3, RefreshCcw, Users, DollarSign } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
    const orderCount = await prisma.order.count();
    const totalRevenue = await prisma.order.aggregate({
        _sum: { total: true }
    });
    const userCount = await prisma.user.count();
    const activeHunts = await prisma.huntProgress.count({ where: { status: "IN_PROGRESS" } });

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Admin Console</h1>
                    <p className="text-muted-foreground">Monitor store performance and manage demo.</p>
                </div>
                <form action={async () => {
                    "use server";
                    await resetDemo();
                }}>
                    <Button variant="destructive" className="gap-2">
                        <RefreshCcw className="h-4 w-4" />
                        Reset Demo Data
                    </Button>
                </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${Number(totalRevenue._sum.total || 0).toFixed(2)}</div>
                        <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Orders</CardTitle>
                        <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{orderCount}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Members</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{userCount}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Hunts</CardTitle>
                        <Badge variant="secondary">{activeHunts}</Badge>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{activeHunts}</div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Quick Links</CardTitle>
                    </CardHeader>
                    <CardContent className="flex gap-4">
                        <Link href="/staff/orders">
                            <Button variant="outline">Staff Order View</Button>
                        </Link>
                        <Link href="/menu">
                            <Button variant="outline">Browse Menu</Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
