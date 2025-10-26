"use client";

import { useSelector } from "react-redux";
import { FaShoppingCart } from "react-icons/fa";
import Link from "next/link";

const CartIcon = () => {
  const cartItems = useSelector((state) => state.cart.items || []);
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Link href="/cart" className="relative">
      <FaShoppingCart className="text-2xl hover:text-pink-600 dark:hover:text-pink-400 transition" />
      {totalQuantity > 0 && (
        <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs font-semibold w-5 h-5 rounded-full flex items-center justify-center">
          {totalQuantity}
        </span>
      )}
    </Link>
  );
};

export default CartIcon;
