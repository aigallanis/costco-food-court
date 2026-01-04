import { prisma } from "@/lib/db";
import { MenuItemCard } from "@/components/ordering/MenuItemCard";
import { CartSummary } from "@/components/ordering/CartSummary";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const dynamic = "force-dynamic";

export default async function MenuPage() {
    const products = await prisma.product.findMany();

    // Group by category
    const categories = ["COMBO", "ENTREE", "DRINK", "DESSERT"];
    const groupedProducts = categories.reduce((acc: Record<string, typeof products>, cat) => {
        acc[cat] = products.filter((p) => p.category === cat);
        return acc;
    }, {} as Record<string, typeof products>);

    return (
        <div className="min-h-screen bg-muted/10 pb-24">
            <header className="bg-white border-b px-4 py-6 sticky top-16 md:top-[64px] z-30">
                <h1 className="text-3xl font-bold tracking-tight mb-2">Food Court Menu</h1>
                <p className="text-muted-foreground">Order ahead and skip the line.</p>
            </header>

            <div className="p-4 max-w-5xl mx-auto space-y-8">
                <Tabs defaultValue="ALL" className="w-full">
                    <div className="sticky top-40 md:top-[160px] z-20 bg-background/95 backdrop-blur py-2 -mx-4 px-4 overflow-x-auto">
                        <TabsList className="w-full justify-start h-auto p-1 bg-muted/50 rounded-xl">
                            <TabsTrigger value="ALL" className="rounded-lg py-2 px-4">All Items</TabsTrigger>
                            {categories.map(cat => (
                                <TabsTrigger key={cat} value={cat} className="rounded-lg py-2 px-4 capitalize">
                                    {cat.toLowerCase()}s
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </div>

                    <TabsContent value="ALL" className="mt-6 space-y-10">
                        {categories.map(cat => (
                            groupedProducts[cat].length > 0 && (
                                <section key={cat} id={cat}>
                                    <h2 className="text-xl font-bold mb-4 capitalize px-1">{cat.toLowerCase()}s</h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {groupedProducts[cat].map(product => (
                                            <MenuItemCard key={product.id} item={{ ...product, price: Number(product.price) }} />
                                        ))}
                                    </div>
                                </section>
                            )
                        ))}
                    </TabsContent>

                    {categories.map(cat => (
                        <TabsContent key={cat} value={cat} className="mt-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {groupedProducts[cat].map(product => (
                                    <MenuItemCard key={product.id} item={{ ...product, price: Number(product.price) }} />
                                ))}
                            </div>
                        </TabsContent>
                    ))}
                </Tabs>
            </div>
            <CartSummary />
        </div>
    );
}
