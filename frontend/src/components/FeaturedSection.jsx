import React from 'react';
import { useCart } from '../context/CartContext';

const FeaturedSection = () => {
  const { addToCart } = useCart();

  const featured = {
    id: 100,
    name: 'Premium Strawberry Cake',
    price: 450,
    description: 'Our signature creation: a delicate sponge cake layered with fresh cream and juicy strawberries, topped with edible flowers.',
  };

  return (
    <div className="bg-gradient-to-r from-warm-brown to-dark-brown py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="animate-float order-2 md:order-1">
            <div className="bg-gradient-to-br from-cream to-beige rounded-3xl overflow-hidden shadow-2xl p-12 text-center">
              <div className="text-8xl">🍓</div>
              <p className="mt-4 text-warm-brown font-serif text-xl font-bold">
                Strawberry Elegance
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="animate-slideUp order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream mb-6">
              Featured Delight
            </h2>
            <p className="text-xl text-beige mb-4">
              {featured.name} - ₹{featured.price}
            </p>
            <p className="text-beige mb-8 text-lg leading-relaxed">
              {featured.description}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-4xl font-bold text-cream">
                ${featured.price.toFixed(2)}
              </span>
              <button
                onClick={() => addToCart(featured)}
                className="bg-cream text-dark-brown px-8 py-4 rounded-lg font-bold hover:bg-beige transition transform hover:scale-105 shadow-lg"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedSection;
