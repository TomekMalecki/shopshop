import productsData from "../data/products.json";

interface Props {
    productId: string;
    quantity: number;
    subtractQuantity: (productId: string) => void;
    addQuantity: (productId: string) => void;
}

const CartProductComponent = ({
    productId,
    quantity,
    subtractQuantity,
    addQuantity,
}: Props) => {
    const targetProduct = productsData.find((prod) => prod.id === productId);

    return targetProduct ? (
        <div>
            <p>{targetProduct.id}</p>
            <p>{targetProduct.name}</p>
            <p>{targetProduct.price / 100}</p>
            <p>Ilość: {quantity}</p>
            <button onClick={() => addQuantity(productId)}>+</button>
            <button onClick={() => subtractQuantity(productId)}>-</button>
        </div>
    ) : (
        <></>
    );
};

export default CartProductComponent;
