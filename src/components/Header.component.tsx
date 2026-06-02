import { useState } from "react";
import { Link } from "@tanstack/react-router";

import { useCart } from "../store/cart";

import { FaCartShopping } from "react-icons/fa6";
import { HiMenuAlt3 } from "react-icons/hi";

const HeaderComponent = () => {
    const [isMenuOpen, setMenuOpen] = useState(false);

    const cart = useCart((state) => state.cart);

    const cartItemsQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0,
    );

    return (
        <header className="min-w-screen flex justify-between items-center p-4">
            <h1 className="text-lg font-bold">
                <Link to="/">shopshop</Link>
            </h1>
            <nav
                className={`${isMenuOpen ? "block" : "hidden"} max-md:bg-blue-300 max-md:absolute max-md:w-screen max-md:h-screen max-md:top-0 max-md:right-0 md:block`}
            >
                <a href="#">Kategorie</a>
                <a href="#">Kategorie</a>
                <a href="#">Kategorie</a>
                <a href="#">Kategorie</a>
                {isMenuOpen && (
                    <button
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className="md:hidden text-lg"
                    >
                        <HiMenuAlt3 />
                    </button>
                )}
            </nav>
            <div className="flex items-center gap-2 text-xl">
                <Link className="relative" to="/cart">
                    {cartItemsQuantity > 0 && (
                        <div className="absolute min-w-3 h-3 px-1 py-[1.5] rounded-sm bg-red-600 top-[-5px] right-[-5px] text-white text-[10px] flex items-center justify-center">
                            {cartItemsQuantity}
                        </div>
                    )}
                    <FaCartShopping />
                </Link>
                <button
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className="md:hidden"
                >
                    <HiMenuAlt3 />
                </button>
            </div>
        </header>
    );
};

export default HeaderComponent;
