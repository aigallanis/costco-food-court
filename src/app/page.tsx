import { getSession } from "@/lib/auth";
import { MembershipCard } from "@/components/dashboard/MembershipCard";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { FeaturedPromo } from "@/components/dashboard/FeaturedPromo";
import { MyUsualOrder } from "@/components/dashboard/MyUsualOrder";
import { OnboardingTutorial } from "@/components/onboarding/OnboardingTutorial";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Home() {
  const session = await getSession();
  // Explicitly type to allow merging
  let user: any = session?.user || { name: "Valued Member", membershipTier: "STANDARD", points: 0 };

  if (session?.user?.id) {
    const dbUser = await prisma.user.findUnique({ where: { id: session.user.id } });
    if (dbUser) {
      // Ensure name is not null for type compatibility
      user = {
        ...user,
        ...dbUser,
        name: dbUser.name || user.name
      };
    }
  }

  return (
    <div className="p-4 space-y-6 max-w-2xl mx-auto">
      <header className="flex justify-between items-center mb-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Welcome back, {user.name?.split(" ")[0]}</h1>
          <p className="text-muted-foreground text-sm">Warehouse #1 - Seattle, WA</p>
        </div>
      </header>

      <MembershipCard
        name={user.name!}
        tier={user.membershipTier as any}
        points={user.points}
      />

      <MyUsualOrder />

      <QuickActions />

      <div className="space-y-2">
        <h2 className="font-semibold text-lg">Featured Deal</h2>
        <FeaturedPromo />
      </div>

      <OnboardingTutorial />

    </div>
  );
}
