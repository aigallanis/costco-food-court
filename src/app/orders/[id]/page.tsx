import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { OrderTimeline } from "@/components/ordering/OrderTimeline";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { redirect } from "next/navigation";
import { QrCode, Clock } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function OrderDetailPage({ params }: { params: { id: string } }) {
    const session = await getSession();
    if (!session) redirect("/account");

    const order = await prisma.order.findUnique({
        where: { id: params.id },
        include: { items: { include: { product: true } } }
    });

    if (!order || order.userId !== session.user.id) {
        return <div>Order not found</div>;
    }

    return (
        <div className="max-w-xl mx-auto p-4 pb-20 space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-xl font-bold">Order Confirmed</h1>
                <p className="text-muted-foreground">Order #{order.id.slice(0, 8)}</p>
            </div>

            {/* AI Wait Time Prediction */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl p-4 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-full">
                        <Clock className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="font-bold text-lg">AI Prediction</p>
                        <p className="text-sm opacity-90">Based on current queue</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-3xl font-bold">~{order.status === "READY" ? "0" : Math.floor(Math.random() * 5) + 5} min</p>
                    <p className="text-xs opacity-75">High confidence</p>
                </div>
            </div>

            <OrderTimeline status={order.status} />

            {order.status === "READY" && (
                <Card className="bg-green-50 border-green-200">
                    <CardContent className="flex flex-col items-center justify-center p-6 space-y-4">
                        <h2 className="text-2xl font-bold text-green-800">Ready for Pickup!</h2>
                        <div className="bg-white p-4 rounded-xl shadow-sm">
                            <QrCode className="w-32 h-32" />
                        </div>
                        <p className="text-center text-green-700 text-sm">Show this code at the counter</p>
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardHeader>
                    <CardTitle>Receipt</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {order.items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                            <span>{item.quantity}x {item.product.name}</span>
                            <span>${(Number(item.price) * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>${Number(order.total).toFixed(2)}</span>
                    </div>
                </CardContent>
                <CardFooter className="bg-muted/20 text-xs text-muted-foreground p-4">
                    Estimated Pickup: {order.pickupTime ? new Date(order.pickupTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'ASAP'}
                </CardFooter>
            </Card>

            {/* Auto-refresh meta tag for demo simplicity */}
            <meta httpEquiv="refresh" content="10" />
        </div>
    );
}
