"use server";

import { prisma } from "@/lib/db";
import { seed } from "../../prisma/seed"; // Importing relative to src/lib
import { revalidatePath } from "next/cache";

export async function resetDemo() {
    try {
        // Delete transactional data
        await prisma.orderItem.deleteMany();
        await prisma.order.deleteMany();
        await prisma.huntProgress.deleteMany();
        // Don't delete Stores or Products if possible, or upsert handles it.
        // Actually, seed upserts store and products (kind of).
        // Let's delete user-specific stuff.
        await prisma.user.deleteMany(); // Cascade?

        // Hunts might need cleanup if we re-create them and they don't have unique slug
        await prisma.checkpoint.deleteMany();
        await prisma.hunt.deleteMany();

        // Re-run seed
        await seed();

        revalidatePath("/");
        return { success: true, message: "Demo Environment Reset Successfully" };
    } catch (error) {
        console.error("Reset Failed:", error);
        return { success: false, message: "Reset Failed" };
    }
}
