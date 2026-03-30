import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { getProducts } from '../services/api';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const mockProducts = [
    {
      id: 1,
      name: 'Hot Coffee ☕',
      price: 80,
      description: 'Freshly brewed aromatic coffee - perfect morning kickstart',
      image_url: 'c:/Users/Vishnu/Downloads/Café.jpg'
    },
    {
      id: 2,
      name: 'Bun Butter 🧈',
      price: 45,
      description: 'Crispy bun with creamy butter - classic breakfast favorite',
      image_url: 'https://via.placeholder.com/300x300/F4A460/FFF?text=Bun+Butter'
    },
    {
      id: 3,
      name: 'Bread Omelette 🥚',
      price: 120,
      description: 'Fluffy omelette sandwich with soft bread - filling breakfast',
      image_url: 'https://via.placeholder.com/300x300/FF8C00/FFF?text=Bread+Omelette'
    },
    {
      id: 4,
      name: 'Jam Toast 🍓',
      price: 60,
      description: 'Toasted bread with sweet strawberry jam spread',
      image_url: 'https://via.placeholder.com/300x300/FF69B4/FFF?text=Jam+Toast'
    },
    {
      id: 5,
      name: 'Chocolate Cake 🍫',
      price: 350,
      description: 'Rich chocolate cake for celebrations',
      image_url: 'https://via.placeholder.com/300x300/8B4513/FFF?text=Chocolate+Cake'
    },
    {
      id: 6,
      name: 'Filter Coffee ☕',
      price: 70,
      description: 'South Indian style filter coffee - strong & flavorful',
      image_url: 'https://via.placeholder.com/300x300/654321/FFF?text=Filter+Coffee'
    },
    {
      id: 7,
      name: 'Vanilla Cupcake 🧁',
      price: 45,
      description: 'Fluffy vanilla cupcakes with buttercream frosting',
      image_url: 'https://via.placeholder.com/300x300/FFF8DC/000?text=Vanilla+Cupcake'
    },
    {
      id: 8,
      name: 'Carrot Cake 🥕',
      price: 320,
      description: 'Moist carrot cake with cream cheese icing',
      image_url: 'https://via.placeholder.com/300x300/FF7F50/FFF?text=Carrot+Cake'
    },
    {
      id: 9,
      name: 'Pound Cake 🍰',
      price: 280,
      description: 'Classic buttery pound cake - perfect tea time',
      image_url: 'https://via.placeholder.com/300x300/D2B48C/FFF?text=Pound+Cake'
    },
    {
      id: 10,
      name: 'Tea + Biscuits ☕🍪',
      price: 50,
      description: 'Masala tea with Parle-G biscuits combo',
      image_url: 'https://via.placeholder.com/300x300/DAA520/FFF?text=Tea+Biscuits'
    },
    {
      id: 11,
      name: 'Red Velvet Cake ❤️',
      price: 380,
      description: 'Velvety red cake with cream cheese frosting',
      image_url: 'https://via.placeholder.com/300x300/C71585/FFF?text=Red+Velvet'
    },
    {
      id: 12,
      name: 'Masala Tea ☕',
      price: 40,
      description: 'Spiced Indian masala chai - comforting & aromatic',
      image_url: 'https://via.placeholder.com/300x300/8B0000/FFF?text=Masala+Tea'
    }
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await getProducts();
        setProducts(response.data);
      } catch (err) {
        setProducts(mockProducts);
        console.error('Using mock products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-5xl font-serif font-bold text-dark-brown text-center mb-4">
          Our Products
        </h1>
        <p className="text-center text-warm-brown text-lg mb-12">
          Discover our full range of premium coffee & desserts ☕🍰
        </p>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-8">
            {error}
          </div>
        )}

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
