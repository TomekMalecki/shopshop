import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import type { DisplayProductData } from "../types";

import HeroComponent from "../components/Hero.component";
import ProductListComponent from "../components/ProductList.component";

import productData from "../data/products.json";
import uploadSampleData from "../db/firebase";

export const Route = createFileRoute("/")({
    component: HomePage,
});

function HomePage() {
    const [products, setProducts] = useState<DisplayProductData[]>(productData);

    return (
        <>
            <HeroComponent />
            <ProductListComponent
                title="Najnowsze produkty"
                products={products}
            />
            <button onClick={uploadSampleData}>abecadlo z pieca spadlo</button>
        </>
    );
}
