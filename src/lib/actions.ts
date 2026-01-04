"use server";

import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

interface CartItemInput {
    id: string;
    quantity: number;
    price: number;
}

export async function placeOrder(cartItems: CartItemInput[], total: number, pickupTimeStr: string | null) {
    const session = await getSession();
    if (!session) {
        throw new Error("Must be logged in");
    }

    // Get Store (hardcoded for demo)
    const store = await prisma.store.findFirst();
    if (!store) throw new Error("Store not found");

    // Create Order
    const order = await prisma.order.create({
        data: {
            userId: session.user.id,
            storeId: store.id,
            status: "PLACED",
            total: total,
            pickupTime: pickupTimeStr ? new Date(pickupTimeStr) : new Date(Date.now() + 15 * 60 * 1000), // Default 15m
            items: {
                create: cartItems.map((item: CartItemInput) => ({
                    productId: item.id,
                    quantity: item.quantity,
                    price: item.price
                }))
            }
        }
    });

    // Award Points (1 point per dollar)
    const pointsEarned = Math.floor(total);
    await prisma.user.update({
        where: { id: session.user.id },
        data: { points: { increment: pointsEarned } }
    });

    revalidatePath("/orders");
    revalidatePath("/"); // Update home membership card
    return { success: true, orderId: order.id };
}

export async function updateOrderStatus(orderId: string, status: string) {
    const session = await getSession();
    // In real app check role === STAFF

    await prisma.order.update({
        where: { id: orderId },
        data: { status }
    });

    revalidatePath("/orders");
    revalidatePath(`/orders/${orderId}`);
    revalidatePath("/staff/orders");
    return { success: true };
}

export async function startHunt(huntId: string) {
    const session = await getSession();
    if (!session) throw new Error("Unauthorized");

    // Check if pending run
    const existing = await prisma.huntProgress.findFirst({
        where: { userId: session.user.id, huntId, status: "IN_PROGRESS" }
    });

    if (existing) return { success: true, runId: existing.id };

    const run = await prisma.huntProgress.create({
        data: {
            userId: session.user.id,
            huntId,
            currentStep: 0,
            status: "IN_PROGRESS"
        }
    });

    revalidatePath("/hunt");
    return { success: true, runId: run.id };
}

export async function submitScan(huntId: string, code: string) {
    const session = await getSession();
    if (!session) return { success: false, message: "Login required" };

    // Find active run for THIS hunt
    const run = await prisma.huntProgress.findFirst({
        where: { userId: session.user.id, huntId: huntId, status: "IN_PROGRESS" },
        orderBy: { startedAt: 'desc' },
        include: { hunt: { include: { checkpoints: { orderBy: { orderIndex: 'asc' } } } } }
    });

    if (!run) return { success: false, message: "No active hunt" };

    const nextCheckpoint = run.hunt.checkpoints[run.currentStep];
    if (!nextCheckpoint) return { success: false, message: "Hunt invalid state" };

    if (code === nextCheckpoint.secretCode) {
        // Correct scan
        const nextStep = run.currentStep + 1;
        const isComplete = nextStep >= run.hunt.checkpoints.length;

        await prisma.huntProgress.update({
            where: { id: run.id },
            data: {
                currentStep: nextStep,
                status: isComplete ? "COMPLETED" : "IN_PROGRESS",
                completedAt: isComplete ? new Date() : null
            }
        });

        // Award bonus points for completion (Dog Dollars)
        if (isComplete) {
            await prisma.user.update({
                where: { id: session.user.id },
                data: { points: { increment: 50 } } // 50 Dog Dollars
            });
        }

        revalidatePath("/hunt");
        revalidatePath("/rewards");
        return { success: true, completed: isComplete, message: isComplete ? "Hunt Completed! +50 Dog Dollars" : "Checkpoint Found!" };
    }

    return { success: false, message: "Invalid Code" };
}

export async function redeemReward(cost: number) {
    const session = await getSession();
    if (!session) return { success: false, message: "Login required" };

    const user = await prisma.user.findUnique({ where: { id: session.user.id } });
    if (!user || user.points < cost) {
        return { success: false, message: "Insufficient Dog Dollars" };
    }

    // Deduct points
    await prisma.user.update({
        where: { id: session.user.id },
        data: { points: { decrement: cost } }
    });

    // In a real app we'd create a Coupon record. 
    // Here we'll just return a success signal and let the UI show a ephemeral code.

    revalidatePath("/rewards");
    revalidatePath("/account");
    return { success: true, code: `DOG-${Math.floor(Math.random() * 10000)}` };
}
