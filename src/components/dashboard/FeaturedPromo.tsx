import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FeaturedPromo() {
    return (
        <Card className="overflow-hidden bg-muted/30 border-none shadow-sm">
            <div className="relative h-48 sm:h-64">
                {/* Placeholder for Hot Dog Image - In real app use Next Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1612392062631-94dd858cba88?auto=format&fit=crop&w=800&q=80")' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                    <div className="text-white w-full">
                        <div className="flex justify-between items-end">
                            <div>
                                <h3 className="font-bold text-lg mb-1">Famous Hot Dog Combo</h3>
                                <p className="text-sm text-gray-200">All beef hot dog + 20oz soda</p>
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="text-3xl font-bold text-yellow-400">$1.50</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="p-4 flex gap-4">
                <Link href="/menu" className="w-full">
                    <Button className="w-full gap-2 font-bold" size="lg">
                        Order Now <ArrowRight className="h-4 w-4" />
                    </Button>
                </Link>
            </div>
        </Card>
    );
}
