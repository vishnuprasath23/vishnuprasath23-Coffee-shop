import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import FeaturedSection from '../components/FeaturedSection';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { getProducts } from '../services/api';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const mockProducts = [
    {
      id: 1,
      name: 'Hot Coffee ☕',
      price: 80,
      description: 'Freshly brewed aromatic coffee - perfect morning kickstart',
    },
    {
      id: 2,
      name: 'Bun Butter 🧈',
      price: 45,
      description: 'Crispy bun with creamy butter - classic breakfast favorite',
    },
    {
      id: 3,
      name: 'Bread Omelette 🥚',
      price: 120,
      description: 'Fluffy omelette sandwich with soft bread - filling breakfast',
    },
    {
      id: 4,
      name: 'Jam Toast 🍓',
      price: 60,
      description: 'Toasted bread with sweet strawberry jam spread',
    },
    {
      id: 5,
      name: 'Chocolate Cake 🍫',
      price: 350,
      description: 'Rich chocolate cake for celebrations',
    },
    {
      id: 6,
      name: 'Filter Coffee ☕',
      price: 70,
      description: 'South Indian style filter coffee - strong & flavorful',
    }
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await getProducts();
        setProducts(response.data.slice(0, 6));
      } catch (error) {
        console.log('Backend unavailable, using mock products:', error);
        setProducts(mockProducts.slice(0, 6));
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      <HeroSection />

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-serif font-bold text-dark-brown text-center mb-12">
          Our Delightful Creations
        </h2>
{loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="text-center mt-12">
              <button
                onClick={() => navigate('/products')}
                className="bg-warm-brown hover:bg-dark-brown text-white px-12 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Shop Now - View All Products
              </button>
            </div>
          </>
        )}
      </div>

      <FeaturedSection />
    </div>
  );
};

export default HomePage;
