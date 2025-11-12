// src/app/products/add/page.js
"use client";

import React, { useState } from "react";
import { FaTag, FaDollarSign, FaBoxes, FaImage, FaStar } from "react-icons/fa";
import axios from "axios";
import { useSelector } from "react-redux"; // For token if needed

const AddProductPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    quantity: "",
    description: "",
    category: "",
    rating: 0,
    image: null,
  });
  const [loading, setLoading] = useState(false);

  const userToken = useSelector((state) => state.auth.token); // Redux token

  // Handle text inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle image
  const handleImageChange = (e) => {
    setFormData((prev) => ({ ...prev, image: e.target.files[0] }));
  };

  // Handle rating
  const handleRating = (value) => {
    setFormData((prev) => ({ ...prev, rating: value }));
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const form = new FormData();
      form.append("name", formData.name);
      form.append("price", formData.price);
      form.append("quantity", formData.quantity);
      form.append("description", formData.description);
      form.append("category", formData.category);
      form.append("rating", formData.rating);
      if (formData.image) {
        form.append("image", formData.image);
      } else {
        alert("Please upload a product image.");
        setLoading(false);
        return;
      }

      // Axios request to backend
      const headers = {};
      if (userToken) headers.Authorization = `Bearer ${userToken}`;

      const response = await axios.post(
        "/api/products",
        form,
        { headers } // Axios automatically sets Content-Type to multipart/form-data
      );

      if (response.data.success) {
        alert("✅ Product added successfully!");
        setFormData({
          name: "",
          price: "",
          quantity: "",
          description: "",
          category: "",
          rating: 0,
          image: null,
        });
      }
    } catch (error) {
      console.error("❌ Error adding product:", error.response?.data || error.message);
      alert("Failed to add product. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-10">
      <div className="bg-white shadow-xl rounded-3xl p-10 w-full max-w-2xl border border-gray-200">
        <h2 className="text-3xl font-semibold text-center mb-8">Add New Product</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name, Price, Quantity */}
          <div className="grid grid-cols-3 gap-4">
            <div className="relative">
              <FaTag className="absolute top-3 left-3 text-gray-400" />
              <input
                name="name"
                placeholder="Product Name"
                value={formData.name}
                onChange={handleChange}
                className="pl-8 w-full border rounded-md p-2 focus:ring-2 focus:ring-teal-400"
                required
              />
            </div>
            <div className="relative">
              <FaDollarSign className="absolute top-3 left-3 text-gray-400" />
              <input
                name="price"
                type="number"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                className="pl-8 w-full border rounded-md p-2 focus:ring-2 focus:ring-teal-400"
                required
              />
            </div>
            <div className="relative">
              <FaBoxes className="absolute top-3 left-3 text-gray-400" />
              <input
                name="quantity"
                type="number"
                placeholder="Stock Quantity"
                value={formData.quantity}
                onChange={handleChange}
                className="pl-8 w-full border rounded-md p-2 focus:ring-2 focus:ring-teal-400"
                required
              />
            </div>
          </div>

          {/* Description */}
          <textarea
            name="description"
            placeholder="Product Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded-md p-3 focus:ring-2 focus:ring-teal-400 resize-none"
            rows={4}
            required
          />

          {/* Category */}
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border rounded-md p-2 focus:ring-2 focus:ring-teal-400"
            required
          >
            <option value="">Select Category</option>
            <option value="Skincare">Skincare</option>
            <option value="Makeup">Makeup</option>
            <option value="Haircare">Haircare</option>
            <option value="Fragrance">Fragrance</option>
            <option value="Bodycare">Bodycare</option>
          </select>

          {/* Rating */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Rating</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((num) => (
                <FaStar
                  key={num}
                  onClick={() => handleRating(num)}
                  className={`cursor-pointer text-2xl ${num <= formData.rating ? "text-yellow-400" : "text-gray-300"}`}
                />
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <FaImage className="absolute top-3 left-3 text-gray-400" />
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="pl-8 w-full border rounded-md p-2 focus:ring-2 focus:ring-teal-400"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-teal-500 to-purple-500 hover:from-teal-600 hover:to-purple-600 text-white font-semibold py-3 rounded-lg transition-all shadow-md"
          >
            {loading ? "Adding Product..." : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProductPage;
