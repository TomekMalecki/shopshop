export type DisplayProductData = {
    id: string;
    name: string;
    price: number;
    imageUrl?: string;
};

export type CartProduct = {
    productId: string;
    quantity: number;
    price: number;
};
