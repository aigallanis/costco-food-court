"use client";

import { Button } from "@/components/ui/button";
import { QrCode } from "lucide-react";
import { submitScan } from "@/lib/actions";
import { toast } from "sonner";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function HuntControls({ huntId, secretCode }: { huntId: string, secretCode: string }) {
    const [scanning, setScanning] = useState(false);
    const router = useRouter();

    const handleScan = async () => {
        setScanning(true);
        // Simulate camera delay
        setTimeout(async () => {
            const result = await submitScan(huntId, secretCode);
            setScanning(false);
            if (result.success) {
                toast.success(result.message);
                router.refresh();
            } else {
                toast.error(result.message);
            }
        }, 800);
    };

    return (
        <Button
            className="w-full h-14 text-lg font-bold gap-2"
            size="lg"
            onClick={handleScan}
            disabled={scanning}
        >
            <QrCode className="h-6 w-6" />
            {scanning ? "Scanning..." : "Simulate Scan QR"}
        </Button>
    );
}
