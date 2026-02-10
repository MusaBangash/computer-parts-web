import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export const Navbar: React.FC = () => {
  const { user, logout, isAdmin } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-400">
          ComputerParts Store
        </Link>

        <div className="flex gap-6 items-center">
          <Link to="/products" className="hover:text-blue-400">
            Products
          </Link>

          {user ? (
            <>
              <Link to="/orders" className="hover:text-blue-400">
                Orders
              </Link>
              {isAdmin() && (
                <Link to="/admin" className="hover:text-orange-400 font-bold">
                  Admin Dashboard
                </Link>
              )}
              <Link to="/profile" className="hover:text-blue-400">
                {user.name}
              </Link>
              <button onClick={handleLogout} className="hover:text-red-400">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-400">
                Login
              </Link>
              <Link to="/register" className="hover:text-blue-400">
                Register
              </Link>
            </>
          )}

          <Link to="/cart" className="relative hover:text-green-400">
            🛒 Cart
            {items.length > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {items.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};
