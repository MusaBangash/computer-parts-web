import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../utils/api';

export const CartPage: React.FC = () => {
  const { items, removeItem, updateQuantity, clearCart, total } = useCart();
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
    if (!user || !token) {
      navigate('/login');
      return;
    }

    setIsCheckingOut(true);
    try {
      const orderItems = items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      }));

      const response = await orderAPI.createOrder({
        items: orderItems,
        shippingAddress: {
          street: '123 Main St',
          city: 'City',
          state: 'State',
          zip: '12345',
          country: 'USA',
        },
        paymentMethod: 'credit-card',
      });

      alert('Order placed successfully!');
      clearCart();
      navigate(`/order/${response.data.order._id}`);
    } catch (error) {
      alert('Checkout failed');
      console.error(error);
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto py-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Shopping Cart</h1>
        <p className="text-gray-600 text-lg mb-4">Your cart is empty</p>
        <button
          onClick={() => navigate('/products')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8">
      <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {items.map((item) => (
              <div key={item.productId} className="flex items-center justify-between p-4 border-b hover:bg-gray-50">
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className="text-gray-600">${item.price.toFixed(2)}</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="bg-gray-300 hover:bg-gray-400 w-8 h-8 rounded"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="bg-gray-300 hover:bg-gray-400 w-8 h-8 rounded"
                    >
                      +
                    </button>
                  </div>

                  <span className="w-24 text-right font-bold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>

                  <button
                    onClick={() => removeItem(item.productId)}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 h-fit">
          <h2 className="text-2xl font-bold mb-4">Order Summary</h2>

          <div className="space-y-3 mb-6 border-b pb-6">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>FREE</span>
            </div>
            <div className="flex justify-between">
              <span>Tax:</span>
              <span>${(total * 0.1).toFixed(2)}</span>
            </div>
          </div>

          <div className="flex justify-between mb-6 text-xl font-bold">
            <span>Total:</span>
            <span>${(total * 1.1).toFixed(2)}</span>
          </div>

          <button
            onClick={handleCheckout}
            disabled={isCheckingOut || !user}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-3 rounded"
          >
            {isCheckingOut ? 'Processing...' : user ? 'Checkout' : 'Login to Checkout'}
          </button>

          <button
            onClick={() => navigate('/products')}
            className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 rounded mt-2"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};
