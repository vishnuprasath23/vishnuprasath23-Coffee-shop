import React, { useState } from 'react';
import { ShoppingCart, Heart, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToFavorites, isFavorite: productIsFavorite } = useFavorites();
  const [showCODModal, setShowCODModal] = useState(false);

  const handleBuyNow = () => {
    setShowCODModal(true);
  };

  const handleCODConfirm = () => {
    addToCart(product);
    console.log('COD order placed for:', product.name);
    setShowCODModal(false);
  };

  const toggleFavorite = () => {
    addToFavorites(product);
  };

  const emojiMap = {
    'Chocolate Cake': '🍫',
    'Vanilla Cake': '🧁',
    'Strawberry Cupcake': '🍓',
    'Coffee Latte': '☕',
  };

  const emoji = emojiMap[product.name] || '🍰';

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-300 animate-slideUp">
      {/* Product Image */}
      <div className="bg-gradient-to-br from-beige to-cream h-48 flex items-center justify-center text-6xl">
        {emoji}
      </div>

      {/* Product Details */}
      <div className="p-6">
        <h3 className="text-xl font-serif font-bold text-dark-brown mb-2">
          {product.name}
        </h3>
        <p className="text-sm text-warm-brown mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Price */}
        <div className="flex justify-between items-center mb-4">
          <span className="text-3xl font-bold text-warm-brown">
            ₹{product.price.toFixed(0)}
          </span>
        </div>

        {/* Buy Now and Favorite Buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleBuyNow}
            className="flex-1 bg-warm-brown text-white py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-dark-brown transition font-semibold"
          >
            <ShoppingCart size={20} />
            <span>Buy Now</span>
          </button>
          <button
            onClick={toggleFavorite}
            className="p-3 bg-gray-100 hover:bg-pink-100 rounded-lg transition transform hover:scale-110"
            title={productIsFavorite(product.id) ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart size={24} fill={productIsFavorite(product.id) ? 'currentColor' : 'none'} strokeWidth={productIsFavorite(product.id) ? 0 : 2} className={`transition-colors ${productIsFavorite(product.id) ? 'text-pink-500' : 'text-gray-400'}`} />
          </button>
        </div>
      </div>

      {/* COD Modal */}
      {showCODModal && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setShowCODModal(false)}>
            <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl transform scale-100" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-end mb-4">
                <button onClick={() => setShowCODModal(false)} className="text-gray-500 hover:text-gray-700">
                  <X size={24} />
                </button>
              </div>
              <h3 className="text-2xl font-serif font-bold text-dark-brown mb-4 text-center">
                {product.name}
              </h3>
              <p className="text-warm-brown mb-8 text-center">
                Confirm your order with Cash on Delivery?
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setShowCODModal(false)}
                  className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCODConfirm}
                  className="px-6 py-3 bg-warm-brown text-white rounded-lg hover:bg-dark-brown transition font-bold shadow-lg"
                >
                  Cash on Delivery
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ProductCard;
