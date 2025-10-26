"use client";

import React, { useState } from "react";
import { addProduct } from "../api/products";
import { FaTag, FaDollarSign, FaAlignLeft, FaList, FaImage, FaBoxes, FaStar } from "react-icons/fa";
import axios from "axios";

export default function ProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image: null,
    stock: "",
    rating: 0,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [imagePreview, setImagePreview] = useState(null);

  const categories = ["Makeup", "Skin Care", "Haircare", "Bodycare"];

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
      setImagePreview(URL.createObjectURL(files[0]));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Handle star click
  const handleStarClick = (starValue) => {
    setFormData({ ...formData, rating: starValue });
  };

  // Upload image to Cloudinary
  const uploadImage = async (file) => {
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "AnupaGurung"); 
    try {
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dhshu4aoc/image/upload", 
        data
      );
      return res.data.secure_url;
    } catch (err) {
      console.error("Image upload failed:", err);
      return null;
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (Number(formData.price) <= 0) {
      setMessage("Price must be greater than 0.");
      setLoading(false);
      return;
    }

    if (Number(formData.stock) < 0) {
      setMessage("Stock must be 0 or greater.");
      setLoading(false);
      return;
    }

    if (formData.rating <= 0) {
      setMessage("Please select a rating.");
      setLoading(false);
      return;
    }

    const imageUrl = formData.image ? await uploadImage(formData.image) : null;
    if (!imageUrl) {
      setMessage("Image upload failed.");
      setLoading(false);
      return;
    }

    const productData = {
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      description: formData.description,
      stock: Number(formData.stock),
      rating: Number(formData.rating),
      imageUrl,
    };

    try {
      await addProduct(productData);
      setMessage("Product added successfully!");
      setFormData({ name: "", category: "", price: "", description: "", image: null, stock: "", rating: 0 });
      setImagePreview(null);
    } catch (err) {
      console.error("Add product failed:", err);
      setMessage("Failed to add product.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto p-10 bg-white rounded-3xl shadow-xl border border-gray-100"
    >
      <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">Add New Product</h2>

      {/* Name, Price & Stock */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
        <div className="relative">
          <FaTag className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Product Name"
            required
            className="pl-12 w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-400 text-lg"
          />
        </div>
        <div className="relative">
          <FaDollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price"
            required
            className="pl-12 w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-400 text-lg"
          />
        </div>
        <div className="relative">
          <FaBoxes className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="Stock Quantity"
            required
            className="pl-12 w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-400 text-lg"
          />
        </div>
      </div>

      {/* Description */}
      <div className="mb-4 relative">
        <FaAlignLeft className="absolute left-4 top-4 text-gray-400" />
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Product Description"
          required
          rows={5}
          className="pl-12 pt-4 w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none text-lg"
        />
      </div>

      {/* Category */}
      <div className="mb-4 relative">
        <FaList className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
          className="pl-12 w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-400 text-lg"
        >
          <option value="">Select Category</option>
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Rating */}
      <div className="mb-4">
        <label className="block mb-2 text-lg font-medium text-gray-700">Rating</label>
        <div className="flex space-x-2">
          {[1,2,3,4,5].map((star) => (
            <FaStar
              key={star}
              className={`cursor-pointer text-2xl ${
                star <= formData.rating ? "text-yellow-400" : "text-gray-300"
              }`}
              onClick={() => handleStarClick(star)}
            />
          ))}
        </div>
      </div>

      {/* Image Upload */}
      <div className="mb-6">
        <label className="flex items-center gap-3 cursor-pointer border border-gray-300 p-3 rounded-lg hover:bg-gray-50 text-lg">
          <FaImage className="text-gray-400" />
          <span>{formData.image ? formData.image.name : "Choose Product Image"}</span>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="hidden"
            required
          />
        </label>
        {imagePreview && (
          <img
            src={imagePreview}
            alt="Preview"
            className="mt-4 w-full h-64 object-cover rounded-lg border border-gray-200"
          />
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-teal-500 text-white py-3 rounded-lg hover:bg-teal-600 transition-all duration-200 font-semibold text-lg"
      >
        {loading ? "Adding..." : "Add Product"}
      </button>

      {message && <p className="mt-6 text-center text-gray-700 font-medium text-lg">{message}</p>}
    </form>
  );
}
