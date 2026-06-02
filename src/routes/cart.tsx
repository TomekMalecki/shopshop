import { createFileRoute } from "@tanstack/react-router";

import { useCart } from "../store/cart";

import CartProductComponent from "../components/CartProduct.component";

export const Route = createFileRoute("/cart")({
    component: RouteComponent,
});

function RouteComponent() {
    const cart = useCart((state) => state.cart);
    const subtractQuantity = useCart((state) => state.subtractQuantity);
    const addQuantity = useCart((state) => state.addQuantity);

    const sum = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);

    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold">Koszyk</h2>
            {cart.length == 0 ? (
                <p className="text-semibold text-lg text-gray-600">
                    Twój koszyk jest pusty.
                </p>
            ) : (
                <>
                    {cart.map((product) => (
                        <CartProductComponent
                            productId={product.productId}
                            quantity={product.quantity}
                            subtractQuantity={subtractQuantity}
                            addQuantity={addQuantity}
                        />
                    ))}
                    <p>Suma: </p>
                </>
            )}
        </div>
    );
}
