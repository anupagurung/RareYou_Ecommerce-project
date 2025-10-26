"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import EditProduct from "@/components/EditProduct";
import { getProductById, updateProduct } from "@/api/products";

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const response = await getProductById(id);
        const productData = response?.data || response;
        setProduct(productData);
      } catch (err) {
        console.error("Failed to fetch product:", err);
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchProduct();
  }, [id]);

  const handleUpdate = async (updatedData) => {
    try {
      await updateProduct(id, updatedData);
      alert("✅ Product updated successfully!");
      router.push("/admin/product-management");
    } catch (err) {
      console.error("Failed to update product:", err);
      alert("❌ Failed to update product");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-600">
        Loading product...
      </div>
    );

  if (!product)
    return (
      <div className="flex justify-center items-center h-screen text-red-500">
        Product not found
      </div>
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <EditProduct product={product} onSubmit={handleUpdate} />
    </div>
  );
}
