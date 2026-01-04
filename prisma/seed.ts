import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seed() {
    console.log("Seeding database...");

    // 1. Create Store
    const store = await prisma.store.upsert({
        where: { slug: "store-001" },
        update: {},
        create: {
            name: "Costco Warehouse #1",
            slug: "store-001",
            location: "Seattle, WA",
        },
    });

    console.log("Created store:", store.name);

    // 2. Create Menu Items
    const menuItems = [
        {
            name: "Hot Dog Combo",
            description: "All Beef Hot Dog and 20oz Soda (with refill)",
            price: 1.50,
            calories: 580,
            category: "COMBO",
            image: "/images/hot-dog.png"
        },
        {
            name: "Chicken Bake",
            description: "Chicken breast, cheese, bacon, and caesar dressing",
            price: 3.99,
            calories: 840,
            category: "ENTREE",
            image: "/images/chicken-bake.png"
        },
        {
            name: "Cheese Pizza Slice",
            description: "Huge slice of cheese pizza",
            price: 1.99,
            calories: 700,
            category: "ENTREE",
            image: "/images/pizza.png"
        },
        {
            name: "Pepperoni Pizza Slice",
            description: "Huge slice of pepperoni pizza",
            price: 1.99,
            calories: 720,
            category: "ENTREE",
            image: "/images/pizza.png"
        },
        {
            name: "Whole Pizza",
            description: "18-inch Whole Pizza (Cheese or Pepperoni)",
            price: 9.95,
            calories: 4200,
            category: "ENTREE",
            image: "/images/pizza.png"
        },
        {
            name: "Soda (20oz)",
            description: "20oz Soda with free refills",
            price: 0.69,
            calories: 200,
            category: "DRINK",
            image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=500&q=80"
        },
        {
            name: "Ice Cream Sundae",
            description: "Vanilla ice cream with strawberry or chocolate sauce",
            price: 2.49,
            calories: 650,
            category: "DESSERT",
            image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=500&q=80"
        }
    ];

    for (const item of menuItems) {
        // Upsert products based on name to avoid dups
        const existing = await prisma.product.findFirst({ where: { name: item.name } });
        if (!existing) {
            await prisma.product.create({ data: item });
        }
    }
    console.log(`Created/Verified menu items`);

    // 3. Create Scavenger Hunts
    const hunts = [
        {
            title: "Warehouse Adventure",
            description: "Find the hidden deals and secret items around the store.",
            checkpoints: [
                {
                    title: "Electronics Department",
                    hint: "I have many screens but no voice. I bring the cinema to your home.",
                    secretCode: "TV-882",
                    orderIndex: 0
                },
                {
                    title: "Bakery Section",
                    hint: "Follow the smell of fresh croissants. I am round, sweet, and come in a dozen.",
                    secretCode: "MUFFIN-99",
                    orderIndex: 1
                },
                {
                    title: "Tire Center",
                    hint: "I keep you rolling safely. Find the Michelin man.",
                    secretCode: "TIRE-001",
                    orderIndex: 2
                }
            ]
        },
        {
            title: "Sample Seeker",
            description: "A delicious journey to find the best free snacks available right now.",
            checkpoints: [
                {
                    title: "Freezer Aisle 4",
                    hint: "Cold and crispy due to be fried. Find the dino nuggets sample station.",
                    secretCode: "DINO-YUM",
                    orderIndex: 0
                },
                {
                    title: "The Corner",
                    hint: "A new energy drink is being poured. Look for the neon green can.",
                    secretCode: "ZIP-FIZZ",
                    orderIndex: 1
                }
            ]
        },
        {
            title: "The Kirkland Quest",
            description: "Identify the legendary generic brand items that beat the originals.",
            checkpoints: [
                {
                    title: "Clothing Tables",
                    hint: "Soft, grey, and logo-embalzon. The dad hoodie of upgrading.",
                    secretCode: "HOODIE-KS",
                    orderIndex: 0
                },
                {
                    title: "Snack Rowe",
                    hint: "A massive tub of chocolate covered almonds. You cannot eat just one.",
                    secretCode: "ALMONDS-1",
                    orderIndex: 1
                }
            ]
        }
    ];

    for (const h of hunts) {
        const hunt = await prisma.hunt.upsert({
            where: { id: h.title.toLowerCase().replace(/ /g, "-") },
            update: {},
            create: {
                id: h.title.toLowerCase().replace(/ /g, "-"),
                title: h.title,
                description: h.description,
                storeId: store.id, // Associate with the created store
                requiredTier: "STANDARD", // Default tier
                checkpoints: {
                    create: h.checkpoints
                }
            }
        });
        console.log(`Created hunt: ${hunt.title}`);
    }

    // 4. Create Demo User
    // Use upsert
    const user = await prisma.user.upsert({
        where: { email: "demo@costco.test" },
        update: { points: 120 },
        create: {
            name: "Demo Member",
            email: "demo@costco.test",
            role: "USER",
            membershipTier: "EXECUTIVE",
            points: 120
        }
    });

    // Create a past order
    await prisma.order.create({
        data: {
            userId: user.id,
            storeId: store.id,
            status: "PICKED_UP",
            total: 1.50,
            items: {
                create: {
                    productId: (await prisma.product.findFirst({ where: { category: "COMBO" } }))?.id!,
                    quantity: 1,
                    price: 1.50
                }
            }
        }
    });

    console.log("Created demo user:", user.email);
}

if (require.main === module) {
    seed()
        .then(async () => {
            await prisma.$disconnect();
        })
        .catch(async (e) => {
            console.error(e);
            await prisma.$disconnect();
            process.exit(1);
        });
}
