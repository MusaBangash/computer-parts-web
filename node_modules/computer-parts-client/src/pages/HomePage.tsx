import React from 'react';
import { useNavigate } from 'react-router-dom';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto py-20 px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to ComputerParts Store</h1>
          <p className="text-xl mb-8">The ultimate destination for premium computer components and parts</p>
          <button
            onClick={() => navigate('/products')}
            className="bg-white text-blue-600 font-bold px-8 py-3 rounded hover:bg-gray-200 transition"
          >
            Start Shopping
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">Why Choose Us?</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold mb-2">Wide Selection</h3>
            <p className="text-gray-600">Browse thousands of computer parts and components from top brands</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-5xl mb-4">💰</div>
            <h3 className="text-2xl font-bold mb-2">Best Prices</h3>
            <p className="text-gray-600">Competitive prices with regular discounts and special offers</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-5xl mb-4">🚚</div>
            <h3 className="text-2xl font-bold mb-2">Fast Shipping</h3>
            <p className="text-gray-600">Free shipping on orders over $50 with express delivery available</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold mb-12">Featured Categories</h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {['CPU', 'GPU', 'RAM', 'SSD', 'PSU'].map((category) => (
            <button
              key={category}
              onClick={() => navigate(`/products?category=${category}`)}
              className="bg-gradient-to-br from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 rounded-lg p-6 text-center font-bold transition"
            >
              {category === 'CPU' && '🖥️'}
              {category === 'GPU' && '🎮'}
              {category === 'RAM' && '💾'}
              {category === 'SSD' && '💿'}
              {category === 'PSU' && '⚡'}
              <div className="mt-2">{category}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
