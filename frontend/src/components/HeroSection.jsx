import React from 'react';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-r from-cream to-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-slideUp">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-dark-brown mb-6 leading-tight">
              Sweet Moments Start Here
            </h1>
            <p className="text-lg text-warm-brown mb-8 leading-relaxed">
              Indulge in our handcrafted desserts made with premium ingredients and love. 
              From classic cakes to modern cupcakes, every bite is pure bliss.
            </p>
            <button
              onClick={() => navigate('/products')}
              className="bg-warm-brown text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-dark-brown transition transform hover:scale-105 shadow-lg"
            >
              Shop Now
            </button>
          </div>

          {/* Right Image */}
          <div className="animate-float">
            <div className="bg-gradient-to-br from-beige to-cream rounded-3xl overflow-hidden shadow-2xl p-8 transform hover:scale-105 transition">
              <div className="text-center text-6xl">🍰</div>
              <div className="mt-4 text-center text-warm-brown font-serif">
                <p className="text-2xl font-bold">Premium Cake</p>
                <p className="text-sm mt-2">Handcrafted with love</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
