import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../utils/api';
import { useCart } from '../context/CartContext';

interface Product {
  _id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  specifications: Record<string, string>;
  rating: number;
  reviews: number;
}

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (id) {
      const fetchProduct = async () => {
        try {
          const response = await productAPI.getProduct(id);
          setProduct(response.data);
        } catch (error) {
          console.error('Failed to fetch product:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchProduct();
    }
  }, [id]);

  const handleAddToCart = () => {
    if (product && quantity > 0 && quantity <= product.stock) {
      addItem({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity,
      });
      alert('Added to cart!');
      navigate('/cart');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-8 text-center">
        <p className="text-lg text-gray-600">Loading...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto py-8 text-center">
        <p className="text-lg text-gray-600">Product not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8">
      <button
        onClick={() => navigate('/products')}
        className="mb-4 bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-8 rounded-lg shadow-md">
        <div>
          <div className="bg-gray-200 h-96 rounded flex items-center justify-center text-gray-600 text-7xl">
            🖥️
          </div>
        </div>

        <div>
          <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.category}</p>

          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl font-bold text-blue-600">${product.price.toFixed(2)}</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl text-yellow-500">★</span>
              <span className="text-lg">{product.rating} ({product.reviews} reviews)</span>
            </div>
          </div>

          <p className="text-gray-700 mb-6">{product.description}</p>

          <div className="mb-6">
            <p className={`text-lg font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {product.stock > 0 ? `In Stock: ${product.stock}` : 'Out of Stock'}
            </p>
          </div>

          <div className="mb-6">
            <label className="block font-bold mb-2">Quantity:</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="bg-gray-300 hover:bg-gray-400 w-10 h-10 rounded"
              >
                −
              </button>
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Math.min(product.stock, Math.max(1, parseInt(e.target.value) || 1)))}
                className="border border-gray-300 rounded px-4 py-2 w-20 text-center"
              />
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="bg-gray-300 hover:bg-gray-400 w-10 h-10 rounded"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 rounded text-lg transition"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {Object.keys(product.specifications).length > 0 && (
        <div className="mt-8 bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Specifications</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="border-b pb-2">
                <p className="font-bold text-gray-700">{key}:</p>
                <p className="text-gray-600">{value}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
