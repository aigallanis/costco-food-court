import { SideNav } from "./SideNav";
import { getSession } from "@/lib/auth";
import { TopHeader } from "./TopHeader";
import { BottomNav } from "./BottomNav";

interface AppLayoutProps {
    children: React.ReactNode;
}

export async function AppLayout({ children }: AppLayoutProps) {
    const session = await getSession();
    return (
        <div className="flex min-h-screen bg-muted/10">
            <SideNav />
            <div className="flex-1 flex flex-col min-w-0">
                <TopHeader user={session?.user} />
                <main className="flex-1 pb-20 md:pb-8">
                    {children}
                </main>
                <BottomNav />
            </div>
        </div>
    );
}
