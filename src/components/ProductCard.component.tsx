import { useCart } from "../store/cart";
import type { DisplayProductData } from "../types";

const ProductCardComponent = ({
    productData,
}: {
    productData: DisplayProductData;
}) => {
    const { id, name, price, imageUrl } = productData;

    const cart = useCart((state) => state.cart);
    const addToCart = useCart((state) => state.addToCart);

    const handleAddToCart = () => {
        addToCart(id);
    };

    console.log(cart);

    return (
        <div className="bg-gray-500 w-50 h-50">
            <img
                src={imageUrl || undefined}
                alt={`Zdjęcie produktu - ${name}`}
            />
            <p>{name}</p>
            <p>{price / 100} zł</p>
            <button onClick={handleAddToCart}>Dodaj do koszyka</button>
        </div>
    );
};

export default ProductCardComponent;
