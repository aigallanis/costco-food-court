import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import RewardsPageClient from "./RewardsPageClient";

export const dynamic = "force-dynamic";

export default async function RewardsPage() {
    const session = await getSession();
    if (!session) redirect("/account");

    const user = await prisma.user.findUnique({
        where: { id: session.user.id }
    });

    if (!user) return null;

    return <RewardsPageClient user={user} />;
}
