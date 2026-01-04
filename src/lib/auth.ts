import { cookies } from "next/headers";
import { prisma } from "./db";

export type Session = {
    user: {
        id: string;
        name: string;
        email: string;
        role: "USER" | "STAFF" | "ADMIN";
        membershipTier: "STANDARD" | "EXECUTIVE";
    };
};

const DEMO_USER_EMAIL = "demo@costco.test";

export async function getSession(): Promise<Session | null> {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("session");

    if (!sessionCookie) return null;

    // In a real app, verify token. Here, we trust the mocked cookie which contains email
    const email = sessionCookie.value;

    const user = await prisma.user.findUnique({
        where: { email },
    });

    if (!user) return null;

    return {
        user: {
            id: user.id,
            name: user.name || "Member",
            email: user.email,
            role: user.role as any,
            membershipTier: user.membershipTier as any,
        },
    };
}

export async function signIn(email: string = DEMO_USER_EMAIL) {
    const cookieStore = await cookies();
    // Set cookie for 1 day
    cookieStore.set("session", email, { httpOnly: true, maxAge: 86400 });
}

export async function signOut() {
    const cookieStore = await cookies();
    cookieStore.delete("session");
}
