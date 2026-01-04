import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronRight } from "lucide-react";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
    const session = await getSession();
    if (!session) redirect("/account");

    const orders = await prisma.order.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: "desc" },
        include: { items: { include: { product: true } } } // Include items for summary
    });

    return (
        <div className="max-w-2xl mx-auto p-4 pb-20">
            <h1 className="text-2xl font-bold mb-6">Your Orders</h1>

            {orders.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                    <p>No orders yet.</p>
                    <Link href="/menu" className="text-primary hover:underline mt-2 inline-block">Order something tasty!</Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <Link key={order.id} href={`/orders/${order.id}`}>
                            <Card className="hover:bg-muted/5 transition-colors">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <div>
                                        <CardTitle className="text-base">Order #{order.id.slice(0, 8)}</CardTitle>
                                        <p className="text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                    </div>
                                    <Badge variant={order.status === "READY" ? "default" : "outline"} className={order.status === "READY" ? "bg-green-600 hover:bg-green-700" : ""}>
                                        {order.status.replace("_", " ")}
                                    </Badge>
                                </CardHeader>
                                <CardContent className="flex justify-between items-center">
                                    <p className="text-sm font-medium">
                                        {order.items.length} items • ${Number(order.total).toFixed(2)}
                                    </p>
                                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
