import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../utils/api';
import { useCart } from '../context/CartContext';

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
  reviews: number;
}

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    if (product.stock > 0) {
      addItem({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: 1,
      });
      alert('Added to cart!');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <div className="mb-4">
        <div className="bg-gray-200 h-40 rounded flex items-center justify-center text-gray-600">
          🖥️
        </div>
      </div>

      <h3 className="font-bold text-lg mb-2 line-clamp-2">{product.name}</h3>

      <p className="text-gray-600 text-sm mb-2">{product.category}</p>

      <div className="flex justify-between items-center mb-3">
        <span className="text-2xl font-bold text-blue-600">${product.price.toFixed(2)}</span>
        <div className="flex items-center gap-1">
          <span className="text-yellow-500">★</span>
          <span className="text-sm">{product.rating} ({product.reviews})</span>
        </div>
      </div>

      <div className="mb-3">
        <p className="text-sm text-gray-600">
          {product.stock > 0 ? (
            <span className="text-green-600">In Stock: {product.stock}</span>
          ) : (
            <span className="text-red-600">Out of Stock</span>
          )}
        </p>
      </div>

      <div className="flex gap-2">
        <Link
          to={`/product/${product._id}`}
          className="flex-1 bg-gray-200 hover:bg-gray-300 py-2 rounded text-center transition"
        >
          View Details
        </Link>
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-2 rounded transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};
