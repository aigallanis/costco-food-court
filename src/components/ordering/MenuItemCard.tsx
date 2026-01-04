"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { toast } from "sonner";
import Image from "next/image";

interface MenuItemProps {
    id: string;
    name: string;
    description: string;
    price: number;
    calories: number;
    image?: string | null;
    category: string;
}

export function MenuItemCard({ item }: { item: MenuItemProps }) {
    const addItem = useCartStore((state) => state.addItem);

    const handleAdd = () => {
        addItem({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image || undefined,
            category: item.category
        });
        toast.success(`Added ${item.name} to cart`);
    };

    return (
        <Card className="overflow-hidden flex flex-col h-full border-none shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-2xl bg-card">
            <div className="relative aspect-[4/3] w-full bg-muted overflow-hidden rounded-t-2xl">
                {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
                ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">No Image</div>
                )}
                {item.category === "COMBO" && (
                    <Badge className="absolute top-3 left-3 bg-primary/90 backdrop-blur-sm hover:bg-primary shadow-md">🔥 Best Value</Badge>
                )}
            </div>
            <CardContent className="flex-1 p-5">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg leading-tight">{item.name}</h3>
                    <span className="font-bold text-xl text-primary">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{item.description}</p>
                <span className="text-xs text-muted-foreground/70">{item.calories} Cal</span>
            </CardContent>
            <CardFooter className="p-5 pt-0">
                <Button onClick={handleAdd} className="w-full font-bold h-12 rounded-xl shadow-sm hover:shadow-md active:scale-95 transition-all" size="lg">
                    <Plus className="h-5 w-5 mr-2" /> Add to Order
                </Button>
            </CardFooter>
        </Card>
    );
}
