"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Camera, Upload, CheckCircle2, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { analyzeReceipt } from "@/lib/ai"; // We'll implement this mock
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/store"; // We might want to add points here but for now just visual

export default function ScanPage() {
    const [scanning, setScanning] = useState(false);
    const [result, setResult] = useState<{ points: number; items: string[] } | null>(null);
    const router = useRouter();

    const handleScan = async () => {
        setScanning(true);
        try {
            // Mock file upload
            const data = await analyzeReceipt(null);
            if (data.success && data.points) {
                setResult({ points: data.points, items: data.items || [] });
                toast.success(`Success! Found ${data.items?.length} items.`);
                // In a real app, we'd call a server action to credit the user
            }
        } catch (e) {
            toast.error("Failed to analyze receipt.");
        } finally {
            setScanning(false);
        }
    };

    return (
        <div className="max-w-md mx-auto p-4 space-y-6 pt-8">
            <Link href="/" className="flex items-center text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
            </Link>

            <div className="space-y-2">
                <h1 className="text-3xl font-bold">Snap-to-Earn</h1>
                <p className="text-muted-foreground">Scan your physical Costco Food Court receipt to earn instant Dog Dollars.</p>
            </div>

            <Card className="border-2 border-dashed border-primary/20 bg-muted/10 overflow-hidden relative">
                <CardContent className="flex flex-col items-center justify-center py-12 space-y-4">
                    {!result ? (
                        <>
                            <div className={`h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center ${scanning ? 'animate-pulse' : ''}`}>
                                {scanning ? <Loader2 className="h-10 w-10 animate-spin text-primary" /> : <Camera className="h-10 w-10 text-primary" />}
                            </div>

                            <div className="text-center space-y-1">
                                <h3 className="font-semibold text-lg">{scanning ? "Analyzing Receipt..." : "Capture Receipt"}</h3>
                                <p className="text-sm text-muted-foreground max-w-[200px]">
                                    {scanning ? "AI Vision is identifying items..." : "Align receipt within the frame"}
                                </p>
                            </div>

                            <Button size="lg" className="w-full max-w-xs font-bold shadow-lg" onClick={handleScan} disabled={scanning}>
                                {scanning ? "Processing..." : "Take Photo"}
                            </Button>
                        </>
                    ) : (
                        <div className="w-full space-y-6 animate-in zoom-in duration-300">
                            <div className="flex flex-col items-center text-center space-y-2">
                                <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-2">
                                    <CheckCircle2 className="h-8 w-8" />
                                </div>
                                <h2 className="text-2xl font-bold text-green-700">+{result.points} Dog Dollars</h2>
                                <p className="text-muted-foreground">Added to your balance!</p>
                            </div>

                            <div className="bg-white rounded-lg p-4 border shadow-sm text-left text-sm space-y-2">
                                <p className="font-semibold text-muted-foreground text-xs uppercase tracking-wider">Identified Items</p>
                                <ul className="space-y-1">
                                    {result.items.map((item, i) => (
                                        <li key={i} className="flex items-center gap-2">
                                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <Button className="w-full" onClick={() => router.push("/")}>Done</Button>
                        </div>
                    )}
                </CardContent>

                {/* Decorative AI visual elements */}
                {scanning && (
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan" style={{ top: '50%' }} />
                    </div>
                )}
            </Card>

            <div className="bg-blue-50 p-4 rounded-lg flex gap-3 text-sm text-blue-700">
                <span className="text-xl">🤖</span>
                <p><strong>AI Powered:</strong> We use advanced computer vision to verify your purchase instantly. No manual entry required.</p>
            </div>
        </div>
    );
}
