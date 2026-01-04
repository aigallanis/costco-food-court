import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
    id: string; // Product ID
    name: string;
    price: number;
    quantity: number;
    image?: string;
    category: string;
}

interface CartState {
    items: CartItem[];
    addItem: (item: Omit<CartItem, "quantity">) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, delta: number) => void;
    clearCart: () => void;
    total: () => number;
    count: () => number;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (item) => {
                const items = get().items;
                const existing = items.find((i) => i.id === item.id);
                if (existing) {
                    set({
                        items: items.map((i) =>
                            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                        ),
                    });
                } else {
                    set({ items: [...items, { ...item, quantity: 1 }] });
                }
            },
            removeItem: (id) =>
                set({ items: get().items.filter((i) => i.id !== id) }),
            updateQuantity: (id, delta) => {
                const items = get().items;
                set({
                    items: items
                        .map((i) =>
                            i.id === id ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i
                        )
                        .filter((i) => i.quantity > 0),
                });
            },
            clearCart: () => set({ items: [] }),
            total: () =>
                get().items.reduce((acc, item) => acc + item.price * item.quantity, 0),
            count: () =>
                get().items.reduce((acc, item) => acc + item.quantity, 0),
        }),
        {
            name: "costco-cart",
        }
    )
);
