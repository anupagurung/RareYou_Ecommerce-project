import React from "react";

const CategoryCard = ({ category, onView }) => {
  return (
    <div className="border rounded-xl shadow-sm hover:shadow-lg transition-all p-4 flex flex-col items-center text-center bg-white">
      <img
        src={category.imageUrl}
        alt={category.name}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      <h3 className="text-lg font-semibold mb-2">{category.name}</h3>
      <p className="text-gray-500 mb-4">{category.description}</p>
      <button
        onClick={() => onView(category.name)}
        className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition"
      >
        View
      </button>
    </div>
  );
};

export default CategoryCard;
