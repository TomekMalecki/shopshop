import { create } from "zustand";
import { type CartProduct } from "../types";

interface CartState {
    cart: CartProduct[];
    addToCart: (productId: string) => void;
    addQuantity: (productId: string) => void;
    subtractQuantity: (productId: string) => void;
}

export const useCart = create<CartState>((set) => ({
    cart: [],

    addToCart: (productId: string) =>
        set((state) => {
            const productExists = state.cart.some(
                (prod) => prod.productId === productId,
            );

            if (!productExists) {
                return { cart: [...state.cart, { productId, quantity: 1 }] };
            }

            return {
                cart: state.cart.map((prod) =>
                    prod.productId === productId
                        ? { ...prod, quantity: prod.quantity + 1 }
                        : prod,
                ),
            };
        }),

    addQuantity: (productId: string) =>
        set((state) => ({
            cart: state.cart.map((prod) =>
                prod.productId === productId
                    ? { ...prod, quantity: prod.quantity + 1 }
                    : prod,
            ),
        })),

    subtractQuantity: (productId: string) =>
        set((state) => {
            const targetProduct = state.cart.find(
                (prod) => prod.productId === productId,
            );

            if (!targetProduct) return {};

            if (targetProduct.quantity > 1) {
                return {
                    cart: state.cart.map((prod) =>
                        prod.productId === productId
                            ? { ...prod, quantity: prod.quantity - 1 }
                            : prod,
                    ),
                };
            }

            return {
                cart: state.cart.filter((prod) => prod.productId !== productId),
            };
        }),
}));
