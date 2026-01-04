import { prisma } from "@/lib/db";
import { updateOrderStatus } from "@/lib/actions";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

export default async function StaffOrdersPage() {
    const orders = await prisma.order.findMany({
        where: {
            status: { notIn: ["PICKED_UP", "CANCELLED"] }
        },
        orderBy: { createdAt: "asc" },
        include: { items: { include: { product: true } } }
    });

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 flex items-center gap-4">
                Staff Order Management
                <Badge variant="outline" className="text-xl px-4 py-1">{orders.length} Active</Badge>
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {orders.map((order) => (
                    <form key={order.id} action={async () => {
                        "use server";
                        let nextStatus = "PREPARING";
                        if (order.status === "PLACED") nextStatus = "PREPARING";
                        else if (order.status === "PREPARING") nextStatus = "READY";
                        else if (order.status === "READY") nextStatus = "PICKED_UP";

                        await updateOrderStatus(order.id, nextStatus);
                    }}>
                        <Card className={`border-t-4 shadow-sm ${order.status === "READY" ? "border-t-green-500 bg-green-50/50" :
                                order.status === "PREPARING" ? "border-t-yellow-500" : "border-t-blue-500"
                            }`}>
                            <CardHeader className="pb-2">
                                <div className="flex justify-between items-start">
                                    <CardTitle>#{order.id.slice(0, 4)}</CardTitle>
                                    <Badge variant={order.status === "READY" ? "default" : "secondary"}>
                                        {order.status}
                                    </Badge>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Placed: {new Date(order.createdAt).toLocaleTimeString()}
                                </p>
                                <p className="text-xs font-bold text-red-600">
                                    Pickup: {order.pickupTime ? new Date(order.pickupTime).toLocaleTimeString() : 'ASAP'}
                                </p>
                            </CardHeader>
                            <CardContent className="py-2">
                                <ul className="text-sm space-y-1">
                                    {order.items.map(item => (
                                        <li key={item.id} className="flex justify-between">
                                            <span>{item.quantity}x {item.product.name}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter className="pt-2">
                                <Button className="w-full" size="lg" disabled={order.status === "PICKED_UP"}>
                                    {order.status === "PLACED" && "Start Preparing"}
                                    {order.status === "PREPARING" && "Mark Ready"}
                                    {order.status === "READY" && "Complete Pickup"}
                                </Button>
                            </CardFooter>
                        </Card>
                    </form>
                ))}

                {orders.length === 0 && (
                    <div className="col-span-full text-center py-20 text-muted-foreground">
                        No active orders. Good job!
                    </div>
                )}
            </div>

            {/* Auto-refresh for Staff View */}
            <meta httpEquiv="refresh" content="5" />
        </div>
    );
}
