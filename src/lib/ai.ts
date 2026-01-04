export async function analyzeReceipt(image: File | null): Promise<{ success: boolean; points?: number; items?: string[] }> {
    // Simulate AI Vision Latency
    await new Promise(resolve => setTimeout(resolve, 2500));

    // Deterministic mock: if it exists, it's a winner
    return {
        success: true,
        points: 25,
        items: ["Hot Dog Combo", "Chicken Bake"]
    };
}

export async function getCartRecommendation(cartItems: any[]): Promise<{ name: string; reason: string; price: number; id: string } | null> {
    await new Promise(resolve => setTimeout(resolve, 1500)); // Think...

    const hasPizza = cartItems.some(i => i.name.toLowerCase().includes("pizza"));
    const hasDrink = cartItems.some(i => i.name.toLowerCase().includes("smoothie") || i.name.toLowerCase().includes("soda"));
    const hasHotDog = cartItems.some(i => i.name.toLowerCase().includes("hot dog"));

    if (hasPizza && !hasDrink) {
        return {
            id: "combo-rec-1",
            name: "Fruit Smoothie",
            price: 2.99,
            reason: "AI Chef: Verify your hydration! A cold smoothie cuts through that cheesy richness perfectly."
        };
    }

    if (hasHotDog && !hasPizza) {
        return {
            id: "combo-rec-2",
            name: "Twisted Churro",
            price: 1.49,
            reason: "AI Chef: Finish strong! A cinnamon churro is the data-backed optimal dessert for a savory hot dog."
        };
    }

    // Default catch-all
    return {
        id: "combo-rec-3",
        name: "Cold Brew Mocha Freeze",
        price: 2.99,
        reason: "AI Chef: Energy levels low? Boost your shopping stamina with a caffeine kick."
    };
}

// AI Wait Time Predictor
export function predictWaitTime(): { minutes: number; confidence: 'high' | 'medium' | 'low'; message: string } {
    const hour = new Date().getHours();
    const isLunchRush = hour >= 11 && hour <= 14;
    const isDinnerRush = hour >= 17 && hour <= 19;

    let baseTime = 5;
    let confidence: 'high' | 'medium' | 'low' = 'high';

    if (isLunchRush) {
        baseTime = 12;
        confidence = 'medium';
    } else if (isDinnerRush) {
        baseTime = 10;
        confidence = 'medium';
    }

    // Add some variance for realism
    const variance = Math.floor(Math.random() * 3) - 1;
    const minutes = Math.max(3, baseTime + variance);

    const messages = [
        `AI predicts ~${minutes} minutes`,
        `Smart estimate: ${minutes} min`,
        `Queue analysis: ${minutes} min wait`
    ];

    return {
        minutes,
        confidence,
        message: messages[Math.floor(Math.random() * messages.length)]
    };
}

// Smart Reorder - Get user's typical order
export interface UsualOrder {
    items: Array<{ id: string; name: string; price: number; quantity: number }>;
    totalSaved: number;
    frequency: string;
}

export function getMyUsualOrder(): UsualOrder | null {
    // In production, this would analyze order history
    // For demo, return a mock "usual" order
    return {
        items: [
            { id: "hot-dog-combo", name: "Hot Dog Combo", price: 1.50, quantity: 1 },
            { id: "pizza-slice", name: "Pepperoni Pizza Slice", price: 1.99, quantity: 1 }
        ],
        totalSaved: 2.50, // Simulated savings from loyalty
        frequency: "3x per week"
    };
}
