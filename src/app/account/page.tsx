import { getSession, signIn, signOut } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, LogOut, CreditCard, MapPin, Receipt, Star } from "lucide-react";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
    const session = await getSession();

    // If not logged in, show login form
    if (!session) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 animate-in fade-in zoom-in duration-300">
                <Card className="w-full max-w-md shadow-2xl border-t-8 border-t-primary">
                    <CardHeader className="text-center pb-2">
                        <div className="mx-auto bg-primary/10 p-6 rounded-full w-fit mb-6">
                            <User className="h-12 w-12 text-primary" />
                        </div>
                        <CardTitle className="text-2xl">Welcome Member</CardTitle>
                        <CardDescription>Sign in to access your digital membership.</CardDescription>
                    </CardHeader>
                    <CardFooter>
                        <form action={async () => {
                            "use server";
                            await signIn("demo@costco.test");
                            redirect("/");
                        }} className="w-full">
                            <Button size="lg" className="w-full font-bold text-lg h-12 shadow-lg hover:shadow-xl transition-all active:scale-95">
                                Sign In with Demo ID
                            </Button>
                        </form>
                    </CardFooter>
                </Card>
            </div>
        );
    }

    const user = await prisma.user.findUnique({ where: { id: session.user.id } });
    if (!user) return null;

    return (
        <div className="max-w-4xl mx-auto p-6 pb-24 space-y-8 animate-in slide-in-from-bottom-5">
            {/* Header Profile Card */}
            <div className="flex flex-col md:flex-row gap-6 items-center bg-card p-6 rounded-xl border shadow-sm">
                <Avatar className="h-24 w-24 border-4 border-primary/10">
                    <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name || 'Member'}`} />
                    <AvatarFallback>{(user.name || 'M')[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1 text-center md:text-left space-y-1">
                    <h1 className="text-3xl font-bold">{user.name || "Valued Member"}</h1>
                    <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
                        <p>{user.email}</p>
                        <span>•</span>
                        <p>Member #8291028381</p>
                    </div>
                    <div className="pt-2">
                        <Badge variant={user.membershipTier === "EXECUTIVE" ? "default" : "secondary"} className="text-sm px-3 py-1">
                            {user.membershipTier === "EXECUTIVE" && <Star className="w-3 h-3 mr-1 fill-current" />}
                            {user.membershipTier} MEMBER
                        </Badge>
                    </div>
                </div>
                <div className="flex flex-col gap-2 min-w-[140px]">
                    <form action={async () => { "use server"; await signOut(); redirect("/"); }}>
                        <Button variant="outline" className="w-full gap-2 border-destructive/30 hover:bg-destructive/10 text-destructive">
                            <LogOut className="h-4 w-4" /> Sign Out
                        </Button>
                    </form>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Sidebar Stats */}
                <Card className="md:col-span-1 h-fit">
                    <CardHeader>
                        <CardTitle className="text-lg">Stats</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Dog Dollars</span>
                            <span className="font-bold text-xl text-yellow-600">{user.points} DD</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Yearly Savings</span>
                            <span className="font-bold text-green-600">$142.50</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Visits this Year</span>
                            <span className="font-bold">12</span>
                        </div>
                    </CardContent>
                </Card>

                <div className="md:col-span-2 space-y-6">
                    {/* Executive Rebate Card */}
                    {user.membershipTier === "EXECUTIVE" && (
                        <Card className="bg-gradient-to-br from-gray-900 to-gray-800 text-white border-none shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <Receipt className="w-64 h-64" />
                            </div>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-xl">
                                    <Badge variant="outline" className="border-yellow-500 text-yellow-500">2% Reward</Badge>
                                    Executive Rebate
                                </CardTitle>
                                <CardDescription className="text-gray-300">
                                    Track your annual 2% reward certificate.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6 relative z-10">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-sm text-gray-400 uppercase tracking-widest">Estimated Reward</p>
                                        <p className="text-5xl font-mono font-bold text-white tracking-tighter">
                                            ${(user.points * 0.02 + 142.50).toFixed(2)}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-400">Next Goal: Membership Payoff</p>
                                        <p className="font-bold text-yellow-500">$120.00</p>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs text-gray-400">
                                        <span>$0</span>
                                        <span>Progress to $120</span>
                                        <span>$120</span>
                                    </div>
                                    <div className="h-3 bg-gray-700 rounded-full overflow-hidden border border-gray-600">
                                        <div
                                            className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400 shadow-[0_0_10px_rgba(234,179,8,0.5)]"
                                            style={{ width: '100%' }} // Mocked full for effect, logic: Math.min(((user.points * 0.02 + 142.50) / 120) * 100, 100)
                                        />
                                    </div>
                                    <p className="text-xs text-center text-gray-300">
                                        You have covered your annual membership fee with rewards!
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    <Tabs defaultValue="preferences" className="w-full">
                        <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent gap-6">
                            <TabsTrigger value="preferences" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 py-3">Preferences</TabsTrigger>
                            <TabsTrigger value="payment" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 py-3">Payment Methods</TabsTrigger>
                            <TabsTrigger value="history" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 py-3">History</TabsTrigger>
                        </TabsList>

                        <TabsContent value="preferences" className="mt-6 space-y-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5" /> Favorite Warehouse</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center justify-between p-3 border rounded-lg bg-muted/20">
                                        <div>
                                            <p className="font-medium">Seattle #001</p>
                                            <p className="text-sm text-muted-foreground">4th Ave S, Seattle, WA</p>
                                        </div>
                                        <Button variant="ghost" size="sm">Change</Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="payment" className="mt-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5" /> Saved Cards</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between p-3 border rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-blue-900 text-white px-2 py-1 rounded text-xs font-bold">VISA</div>
                                            <div>
                                                <p className="font-medium">Citi Costco Anywhere</p>
                                                <p className="text-sm text-muted-foreground">Ends in •••• 4242</p>
                                            </div>
                                        </div>
                                        <Badge variant="outline">Default</Badge>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="history" className="mt-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2"><Receipt className="h-5 w-5" /> Recent Orders</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-center py-8 text-muted-foreground">
                                        See "Orders" tab for full history.
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    );
}
