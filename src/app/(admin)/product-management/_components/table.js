// src/app/(admin)/product-management/_components/table.js
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Pencil, PlusCircle, Download, Trash2, ArrowUpDown } from "lucide-react";
import Image from "next/image";
import { getProducts } from "@/api/products";
import DeleteConfirmationModal from "@/components/modals/DeleteConfirmationModal"; // Import the modal
import ToastMessage from "@/components/ToastMessage"; // Import the toast

export default function ProductTable() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  // State for modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToDeleteId, setProductToDeleteId] = useState(null);

  // State for toast message
  const [toast, setToast] = useState(null); // { message: '...', type: 'success' | 'error' }

  // Fetch data
  useEffect(() => {
    async function fetchProducts() {
      try {
        const responseData = await getProducts();
        let productList = [];

        if (responseData?.success && Array.isArray(responseData.data)) {
          productList = responseData.data;
        } else if (responseData?.success && Array.isArray(responseData.data?.products)) {
          productList = responseData.data.products;
        } else {
          console.warn("Unexpected API response:", responseData);
        }

        setProducts(productList);
      } catch (err) {
        console.error("Error fetching products:", err);
        setToast({ message: "Failed to fetch products.", type: "error" });
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // Sorting logic
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedProducts = [...products].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const valueA = a[sortConfig.key] ?? "";
    const valueB = b[sortConfig.key] ?? "";

    if (typeof valueA === "string") {
      return sortConfig.direction === "asc"
        ? valueA.localeCompare(valueB)
        : valueB.localeCompare(valueA);
    } else {
      return sortConfig.direction === "asc" ? valueA - valueB : valueB - valueA;
    }
  });

  const handleEdit = (id) => router.push(`/product-management/edit/${id}`);
  const handleAddProduct = () => router.push(`/products/add`);

  // Open the confirmation modal
  const openDeleteModal = (id) => {
    setProductToDeleteId(id);
    setIsModalOpen(true);
  };

  // Close the confirmation modal
  const closeDeleteModal = () => {
    setIsModalOpen(false);
    setProductToDeleteId(null);
  };

  // Confirm delete action (after "Yes, I'm sure" is clicked)
  const confirmDelete = async () => {
    if (productToDeleteId) {
      try {
        // TODO: Integrate your actual API call for deleting the product here
        // Example: const response = await deleteProductApi(productToDeleteId);
        // if (response.success) { ... } else { throw new Error(...) }

        // Simulate API call success
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay

        setProducts(products.filter((p) => (p._id || p.id) !== productToDeleteId));
        setToast({ message: "Product deleted successfully!", type: "success" });
      } catch (error) {
        console.error("Failed to delete product:", error);
        setToast({ message: "Failed to delete product.", type: "error" });
      } finally {
        closeDeleteModal(); // Close modal regardless of success/failure
      }
    }
  };

  const totalSales = products.reduce(
    (acc, p) => acc + (p.price * (p.soldQuantity || 0)),
    0
  );

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-purple-600"></div>
      </div>
    );

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md overflow-x-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Product Management</h2>
          <p className="text-sm text-gray-500">
            All Products: <b>{products.length}</b> &nbsp; Total sales:{" "}
            <b>${totalSales.toLocaleString()}</b>
          </p>
        </div>

        <div className="flex items-center gap-3 mt-4 sm:mt-0">
          <button
            onClick={handleAddProduct}
            className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            <PlusCircle size={16} /> Add new product
          </button>

          <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100 transition">
            <Download size={16} /> Export
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 text-gray-700 text-sm font-semibold border-b">
              {[
                { key: "sn", label: "S.N" },
                { key: "name", label: "Product" },
                { key: "brand", label: "Brand" },
                { key: "category", label: "Category" },
                { key: "price", label: "Price" },
                { key: "stock", label: "Stock" },
                { key: "createdAt", label: "Created At" },
                { key: "actions", label: "Actions" },
              ].map((col) => (
                <th
                  key={col.key}
                  className={`py-3 px-4 ${
                    col.key !== "actions" ? "cursor-pointer" : "text-right"
                  }`}
                  onClick={() => col.key !== "actions" && handleSort(col.key)}
                >
                  <div className="flex items-center justify-between">
                    <span>{col.label}</span>
                    {col.key !== "actions" && (
                      <ArrowUpDown
                        size={14}
                        className={`transition ${
                          sortConfig.key === col.key
                            ? "text-purple-600"
                            : "text-gray-400"
                        }`}
                      />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {sortedProducts.length > 0 ? (
              sortedProducts.map((p, index) => {
                const imageUrl = p.imageUrl || p.image || null;
                const finalSrc =
                  imageUrl && !imageUrl.startsWith("http") ? `/${imageUrl}` : imageUrl;

                let stockColor = "bg-red-500";
                if (p.stock > 10) stockColor = "bg-green-500";
                else if (p.stock > 0) stockColor = "bg-yellow-500";

                return (
                  <tr key={p._id || index} className="border-b hover:bg-gray-50 transition">
                    <td className="py-3 px-4 text-gray-700">{index + 1}.</td>

                    <td className="py-3 px-4 flex items-center gap-3">
                      {finalSrc ? (
                        <Image
                          src={finalSrc}
                          alt={p.name}
                          width={40}
                          height={40}
                          className="rounded-md object-cover border"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-gray-200 rounded-md flex items-center justify-center text-xs text-gray-500">
                          No Img
                        </div>
                      )}
                      <span className="text-gray-800 font-medium">{p.name}</span>
                    </td>

                    <td className="py-3 px-4 text-gray-600">{p.brand || "-"}</td>

                    <td className="py-3 px-4">
                      <span className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded">
                        {p.category || "Uncategorized"}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-gray-700">$ {p.price?.toLocaleString()}</td>

                    <td className="py-3 px-4 text-gray-700 flex items-center">
                      <span
                        className={`inline-block w-3 h-3 rounded-full mr-2 ${stockColor}`}
                      ></span>
                      {p.stock ?? 0}
                    </td>

                    <td className="py-3 px-4 text-gray-600">
                      {p.createdAt
                        ? new Date(p.createdAt).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "-"}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex justify-end items-center gap-3">
                        <button
                          onClick={() => handleEdit(p._id || p.id)}
                          className="p-1 text-purple-600 hover:text-purple-800"
                        >
                          <Pencil size={18} />
                        </button>
                        {/* Calls the new modal opener */}
                        <button
                          onClick={() => openDeleteModal(p._id || p.id)}
                          className="p-1 text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="8" className="text-center text-gray-500 py-8 italic">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
      />

      {/* Toast Message */}
      {toast && (
        <ToastMessage
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}