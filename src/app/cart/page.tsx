"use client";

import { useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Minus, Plus, ShoppingBag, ArrowLeft, Clock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { placeOrder } from "@/lib/actions";
import { useRouter } from "next/navigation";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export default function CartPage() {
    const { items: cart, updateQuantity, total: getTotal, clearCart } = useCartStore(); // Aliased for compatibility with new code
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [pickupOption, setPickupOption] = useState("ASAP");
    const [showApplePaySheet, setShowApplePaySheet] = useState(false);
    const [processingApplePay, setProcessingApplePay] = useState(false);
    const router = useRouter();

    const total = getTotal();

    const handleCheckout = async () => {
        setIsSubmitting(true);
        // Simulate network
        await new Promise(r => setTimeout(r, 1000));

        try {
            const pickupTime = pickupOption === "ASAP" ? new Date(Date.now() + 10 * 60000).toISOString() :
                pickupOption === "15" ? new Date(Date.now() + 15 * 60000).toISOString() :
                    new Date(Date.now() + 30 * 60000).toISOString();

            const result = await placeOrder(cart, total, pickupTime);
            if (result.success) {
                clearCart();
                toast.success("Order placed successfully! + " + Math.floor(total) + " Dog Dollars");
                router.push(`/orders/${result.orderId}`);
            }
        } catch (e) {
            toast.error("Failed to place order");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleApplePay = () => {
        setShowApplePaySheet(true);
        // Auto-simulate "Face ID" and success after delay
        setTimeout(() => {
            setProcessingApplePay(true);
            setTimeout(async () => {
                // Complete order
                await handleCheckout();
                setShowApplePaySheet(false);
            }, 1500);
        }, 1000);
    };

    if (cart.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4 animate-in zoom-in p-4">
                <div className="bg-muted p-6 rounded-full">
                    <ShoppingBag className="h-16 w-16 text-muted-foreground" />
                </div>
                <h1 className="text-2xl font-bold">Your Tray is Empty</h1>
                <p className="text-muted-foreground">Go find some delicious deals!</p>
                <Link href="/menu">
                    <Button size="lg">Browse Menu</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="p-4 pb-24 max-w-lg mx-auto space-y-6">
            <Link href="/menu" className="flex items-center text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Menu
            </Link>

            <h1 className="text-2xl font-bold flex items-center gap-2">
                <ShoppingBag className="h-6 w-6" /> Current Order
            </h1>

            {/* Apple Pay Sheet Simulation */}
            {showApplePaySheet && (
                <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-lg rounded-t-[20px] p-6 pb-12 space-y-6 animate-in slide-in-from-bottom duration-300">
                        <div className="flex justify-between items-start border-b pb-4">
                            <div className="flex items-center gap-2">
                                <div className="bg-black text-white p-1 rounded">
                                    <span className="font-bold text-xs tracking-tighter">Pay</span>
                                </div>
                                <span className="font-semibold text-lg">Costco Wholesale</span>
                            </div>
                            <Button variant="ghost" size="sm" className="text-blue-500 rounded-full h-8 w-8 p-0" onClick={() => setShowApplePaySheet(false)}>Cancel</Button>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground uppercase text-xs font-bold">Total</span>
                                <span className="text-xl font-bold">${total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-y">
                                <span className="text-sm font-medium">Citi Costco Anywhere</span>
                                <span className="text-sm text-muted-foreground">•••• 4242</span>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center py-8 space-y-4">
                            {processingApplePay ? (
                                <>
                                    <div className="h-12 w-12 rounded-full border-4 border-blue-500 border-t-transparent animate-spin" />
                                    <p className="font-semibold text-sm">Processing...</p>
                                </>
                            ) : (
                                <>
                                    <div className="h-16 w-16 mb-2">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full text-blue-500 animate-pulse">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                                        </svg>
                                    </div>
                                    <p className="font-bold text-lg">Double Click Side Button</p>
                                    <p className="text-xs text-muted-foreground">Confirm with Face ID</p>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <div className="space-y-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Items</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {cart.map((item) => (
                            <div key={item.id} className="flex gap-4 items-center">
                                {item.image && (
                                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-md object-cover bg-muted" />
                                )}
                                <div className="flex-1">
                                    <h3 className="font-semibold">{item.name}</h3>
                                    <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, -1)}>
                                        <Minus className="h-3 w-3" />
                                    </Button>
                                    <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, 1)}>
                                        <Plus className="h-3 w-3" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Clock className="h-5 w-5" /> Pickup Time
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <RadioGroup defaultValue="ASAP" onValueChange={setPickupOption} className="grid grid-cols-3 gap-4">
                            <div>
                                <RadioGroupItem value="ASAP" id="asap" className="peer sr-only" />
                                <Label
                                    htmlFor="asap"
                                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                >
                                    <span className="text-lg font-bold">ASAP</span>
                                    <span className="text-xs text-muted-foreground">~10 min</span>
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="15" id="15" className="peer sr-only" />
                                <Label
                                    htmlFor="15"
                                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                >
                                    <span className="text-lg font-bold">15m</span>
                                    <span className="text-xs text-muted-foreground">Later</span>
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="30" id="30" className="peer sr-only" />
                                <Label
                                    htmlFor="30"
                                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                >
                                    <span className="text-lg font-bold">30m</span>
                                    <span className="text-xs text-muted-foreground">Later</span>
                                </Label>
                            </div>
                        </RadioGroup>
                    </CardContent>
                </Card>

                <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t md:static md:border-none md:p-0">
                    <div className="bg-muted p-4 rounded-xl flex justify-between items-center mb-6">
                        <span className="font-bold text-lg">Total</span>
                        <span className="font-bold text-2xl text-primary">${total.toFixed(2)}</span>
                    </div>

                    <div className="space-y-3">
                        <Button
                            className="w-full h-12 bg-black hover:bg-black/90 text-white font-bold text-lg shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
                            onClick={handleApplePay}
                            disabled={isSubmitting}
                        >
                            <svg className="h-5 w-auto fill-current" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
                                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 43.3-25.6 63.7 26.2 1.3 52.6-9.1 69.5-26.1z" />
                            </svg>
                            Pay
                        </Button>

                        <div className="relative flex items-center py-2">
                            <div className="flex-grow border-t border-muted"></div>
                            <span className="flex-shrink-0 mx-4 text-muted-foreground text-xs uppercase">Or</span>
                            <div className="flex-grow border-t border-muted"></div>
                        </div>

                        <Button
                            className="w-full h-12 text-lg font-bold"
                            size="lg"
                            onClick={handleCheckout}
                            disabled={isSubmitting}
                            variant="outline"
                        >
                            {isSubmitting ? "Placing Order..." : "Place Order"}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
