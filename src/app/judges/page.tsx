import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function JudgesPage() {
    return (
        <div className="max-w-4xl mx-auto p-8 pb-24 space-y-12">
            <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight">Costco Food Court App</h1>
                <p className="text-xl text-muted-foreground">
                    A retail-grade mobile web experience designed for speed, value, and delight.
                </p>
                <div className="flex gap-2">
                    <Badge variant="secondary">Next.js 14</Badge>
                    <Badge variant="secondary">Prisma</Badge>
                    <Badge variant="secondary">Tailwind</Badge>
                    <Badge variant="secondary">SQLite</Badge>
                </div>
            </div>

            <section className="grid md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Problem</CardTitle>
                    </CardHeader>
                    <CardContent>
                        Costco members love the food court but hate the lines. The current experience is disconnected from the shopping trip and doesn't leverage the membership loyalty or gamify the warehouse discovery experience.
                    </CardContent>
                </Card>
                <Card className="bg-blue-50 border-blue-200">
                    <CardHeader>
                        <CardTitle className="text-blue-900">Solution</CardTitle>
                    </CardHeader>
                    <CardContent className="text-blue-800">
                        A purpose-built web app that combines <strong>Order Ahead</strong> (skip the line), <strong>Rewards Wallet</strong> (gamified hot dog earning), and <strong>In-Store Scavenger Hunt</strong> (traffic shaping) into one cohesive "Member Companion" tool.
                    </CardContent>
                </Card>
            </section>

            <section className="space-y-4">
                <h2 className="text-2xl font-bold">Architecture & Tech Stack</h2>
                <Separator />
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="font-semibold mb-2">Frontend</h3>
                        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                            <li>Next.js 14 App Router (Server Components)</li>
                            <li>Tailwind CSS + Shadcn/UI (Design System)</li>
                            <li>Zustand (Client State/Cart)</li>
                            <li>Lucide React (Icons)</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-2">Backend & Data</h3>
                        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                            <li>Next.js Server Actions (Mutations)</li>
                            <li>Prisma ORM (Type-safe DB access)</li>
                            <li>SQLite (Portable database file)</li>
                            <li>Mock Auth (Cookie-based session)</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-2xl font-bold">Key Differentiators</h2>
                <Separator />
                <div className="grid gap-4">
                    <div className="p-4 border rounded-lg">
                        <h3 className="font-bold">Retail-Grade UX</h3>
                        <p className="text-muted-foreground">High contrast, large touch targets, and instant page loads optimized for spotty warehouse Wi-Fi.</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                        <h3 className="font-bold">Gamified Discovery</h3>
                        <p className="text-muted-foreground">The Scavenger Hunt isn't just fun—it drives traffic to high-margin aisles ("Traffic Shaping") and increases linger time.</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                        <h3 className="font-bold">Lifecycle Management</h3>
                        <p className="text-muted-foreground">Full transparency from "Draft" to "Picked Up" with role-based Staff views to manage throughput.</p>
                    </div>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-2xl font-bold">Roadmap</h2>
                <Separator />
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Q3 2025:</strong> Integration with POS for inventory sync.</li>
                    <li><strong>Q4 2025:</strong> AI-powered "Predictive Pickup" using geolocation.</li>
                    <li><strong>Q1 2026:</strong> Executive Member exclusive "Secret Menu" drops.</li>
                </ul>
            </section>
        </div>
    );
}
