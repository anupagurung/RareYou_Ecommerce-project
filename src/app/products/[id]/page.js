"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getProducts } from "../../../api/products";
import ProductDetails from "../../../components/ProductDetails";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await getProducts();
        // ✅ Safely get products array
        const products = data?.data?.products || [];

        // ✅ Find the correct product
        const found = products.find((p) => String(p._id) === String(id));

        setProduct(found || null);
      } catch (error) {
        console.error("Error fetching product details:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-96 text-gray-600 text-lg">
        Loading product details...
      </div>
    );

  if (!product)
    return (
      <div className="flex items-center justify-center h-96 text-gray-600 text-lg">
        Product not found.
      </div>
    );

  return <ProductDetails product={product} />;
}
