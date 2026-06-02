import type { DisplayProductData } from "../types";

import ProductCardComponent from "./ProductCard.component";

const ProductListComponent = ({
    products,
    title = "Produkty",
}: {
    products: DisplayProductData[];
    title: string;
}) => {
    return (
        <div>
            <h3 className="p-4 font-semibold text-xl">{title}</h3>
            <div className="px-4 overflow-x-scroll flex gap-4 [&>div]:shrink-0">
                {products.map((product) => (
                    <ProductCardComponent
                        key={product.id}
                        productData={product}
                    />
                ))}
            </div>
        </div>
    );
};

export default ProductListComponent;
