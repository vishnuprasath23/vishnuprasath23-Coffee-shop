    import React, { useState, useEffect } from 'react';

import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { placeOrder } from '../services/api';
import { Trash2, Plus, Minus } from 'lucide-react';
import Toast from '../components/Toast';

const CartPage = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart, address, setAddress, paymentMethod, setPaymentMethod } = useCart();
  const { user } = useAuth();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isFormReady, setIsFormReady] = useState(false);

  useEffect(() => {
    const ready = !!(address.street && address.city && address.state && address.zipCode && address.phone && paymentMethod && user);
    setIsFormReady(ready);
  }, [address, paymentMethod, user]);

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Validate address
    if (!address.street || !address.city || !address.state || !address.zipCode || !address.phone) {
      setToastMessage('Please fill all address fields.');
      setShowToast(true);
      return;
    }

    try {
      await placeOrder({
        cart,
        address,
        paymentMethod,
        totalPrice: parseFloat(getTotalPrice())
      });
      setToastMessage('Order placed successfully!');
      setShowToast(true);
      setTimeout(() => {
        clearCart();
        navigate('/');
      }, 2000);
    } catch (error) {
      console.error('Checkout error:', error);
      setToastMessage('Failed to place order (backend may not be running). Try again.');
      setShowToast(true);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-4">🛒</p>
          <h2 className="text-3xl font-serif font-bold text-dark-brown mb-4">
            Your Cart is Empty
          </h2>
          <p className="text-warm-brown mb-8">
            Add some delicious desserts to get started!
          </p>
          <button
            onClick={() => navigate('/products')}
            className="bg-warm-brown text-white px-8 py-4 rounded-lg font-bold hover:bg-dark-brown transition"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream py-20">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-5xl font-serif font-bold text-dark-brown mb-12">
          Shopping Cart
        </h1>

        {/* Cart Items */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          {cart.map((item) => (
            <div
              key={item.id}
              className="border-b border-beige p-6 flex items-center justify-between hover:bg-cream transition"
            >
              <div className="flex items-center space-x-4 flex-1">
                <span className="text-4xl">🍰</span>
                <div>
                  <h3 className="text-xl font-bold text-dark-brown">
                    {item.name}
                  </h3>
                  <p className="text-warm-brown">${item.price.toFixed(2)}</p>
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="p-2 hover:bg-beige rounded-lg transition"
                >
                  <Minus size={20} className="text-dark-brown" />
                </button>
                <span className="w-8 text-center font-bold text-dark-brown">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="p-2 hover:bg-beige rounded-lg transition"
                >
                  <Plus size={20} className="text-dark-brown" />
                </button>
              </div>

              {/* Price */}
              <div className="text-right w-24">
                <p className="text-lg font-bold text-warm-brown">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="ml-6 p-2 hover:bg-red-100 rounded-lg transition"
              >
                <Trash2 size={20} className="text-red-500" />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-bold text-dark-brown">Subtotal:</span>
            <span className="text-xl font-bold text-warm-brown">
              ${getTotalPrice()}
            </span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-bold text-dark-brown">Shipping:</span>
            <span className="text-xl font-bold text-warm-brown">Free</span>
          </div>
          <div className="border-t-2 border-beige pt-4 flex justify-between items-center">
            <span className="text-2xl font-bold text-dark-brown">Total:</span>
            <span className="text-3xl font-bold text-warm-brown">
              ${getTotalPrice()}
            </span>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-serif font-bold text-dark-brown mb-6">
            Delivery Address
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Street Address *"
              value={address.street}
              onChange={(e) => setAddress({ ...address, street: e.target.value })}
              className="p-3 border border-beige rounded-lg focus:ring-2 focus:ring-warm-brown focus:border-transparent"
            />
            <input
              type="text"
              placeholder="City *"
              value={address.city}
              onChange={(e) => setAddress({ ...address, city: e.target.value })}
              className="p-3 border border-beige rounded-lg focus:ring-2 focus:ring-warm-brown focus:border-transparent"
            />
            <input
              type="text"
              placeholder="State *"
              value={address.state}
              onChange={(e) => setAddress({ ...address, state: e.target.value })}
              className="p-3 border border-beige rounded-lg focus:ring-2 focus:ring-warm-brown focus:border-transparent"
            />
            <input
              type="text"
              placeholder="ZIP Code *"
              value={address.zipCode}
              onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
              className="p-3 border border-beige rounded-lg focus:ring-2 focus:ring-warm-brown focus:border-transparent"
            />
            <input
              type="tel"
              placeholder="Phone *"
              value={address.phone}
              onChange={(e) => setAddress({ ...address, phone: e.target.value })}
              className="md:col-span-2 p-3 border border-beige rounded-lg focus:ring-2 focus:ring-warm-brown focus:border-transparent"
            />
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-serif font-bold text-dark-brown mb-6">
            Payment Method
          </h3>
<div className="space-y-3">
            <label className="flex items-center p-4 border border-beige rounded-xl hover:border-warm-brown cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mr-3 text-warm-brown w-4 h-4"
              />
              <span className="font-bold text-dark-brown flex items-center">
                🛒 Cash on Delivery / Shop Pickup
              </span>
            </label>
            <label className="flex items-center p-4 border border-beige rounded-xl hover:border-warm-brown cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mr-3 text-warm-brown w-4 h-4"
              />
              <span className="font-bold text-dark-brown flex items-center">
                💳 Credit/Debit Card
              </span>
            </label>


            <label className="flex items-center p-4 border border-beige rounded-xl hover:border-warm-brown cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="paytm-scan"
                checked={paymentMethod === 'paytm-scan'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mr-3 text-warm-brown w-4 h-4"
              />
              <span className="font-bold text-dark-brown flex items-center">
                💳 Paytm Scan
              </span>
            </label>
            <label className="flex items-center p-4 border border-beige rounded-xl hover:border-warm-brown cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="phonepe"
                checked={paymentMethod === 'phonepe'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mr-3 text-warm-brown w-4 h-4"
              />
              <span className="font-bold text-dark-brown flex items-center">
                📱 PhonePe
              </span>
            </label>
            <label className="flex items-center p-4 border border-beige rounded-xl hover:border-warm-brown cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="gpay"
                checked={paymentMethod === 'gpay'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mr-3 text-warm-brown w-4 h-4"
              />
              <span className="font-bold text-dark-brown flex items-center">
                🔗 Google Pay
              </span>
            </label>
          </div>
        </div>

        {/* Checkout Button */}
        <div className="flex space-x-4">
          <button
            onClick={() => navigate('/products')}
            className="flex-1 bg-beige text-dark-brown py-4 rounded-lg font-bold hover:bg-warm-brown hover:text-white transition"
          >
            Continue Shopping
          </button>
          <button
            onClick={handleCheckout}
            disabled={!isFormReady}
            className={`flex-1 py-4 rounded-lg font-bold transition flex items-center justify-center ${isFormReady ? 'bg-warm-brown text-white hover:bg-dark-brown cursor-pointer' : 'bg-gray-400 text-gray-600 cursor-not-allowed opacity-70'}`}
          >
            Place Order ₹{getTotalPrice()}
          </button>
        </div>
      </div>

      {showToast && (
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
};

export default CartPage;
