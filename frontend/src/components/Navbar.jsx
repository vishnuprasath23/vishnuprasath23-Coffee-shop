import React, { useState } from 'react';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { getTotalItems } = useCart();
  const user = localStorage.getItem('user');

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <nav className="bg-cream shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => navigate('/')}
          >
            <span className="text-3xl font-serif font-bold text-warm-brown">
              🍰 Sweet Moments
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => navigate('/')}
              className="text-dark-brown hover:text-warm-brown transition"
            >
              Home
            </button>
            <button
              onClick={() => navigate('/products')}
              className="text-dark-brown hover:text-warm-brown transition"
            >
              Products
            </button>
            <button
              onClick={() => navigate('/services')}
              className="text-dark-brown hover:text-warm-brown transition"
            >
              Services
            </button>
            <button
              onClick={() => navigate('/contact')}
              className="text-dark-brown hover:text-warm-brown transition"
            >
              Contact
            </button>
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => navigate('/cart')}
              className="relative p-2 text-dark-brown hover:text-warm-brown transition"
            >
              <ShoppingCart size={24} />
              {getTotalItems() > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {getTotalItems()}
                </span>
              )}
            </button>
            {user ? (
              <>
                <span className="text-dark-brown">{JSON.parse(user).username}</span>
                <button
                  onClick={handleLogout}
                  className="bg-warm-brown text-white px-4 py-2 rounded-lg hover:bg-dark-brown transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="bg-warm-brown text-white px-4 py-2 rounded-lg hover:bg-dark-brown transition"
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => navigate('/cart')}
              className="relative p-2 text-dark-brown"
            >
              <ShoppingCart size={20} />
              {getTotalItems() > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">
                  {getTotalItems()}
                </span>
              )}
            </button>
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-dark-brown hover:text-warm-brown"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button
                onClick={() => {
                  navigate('/');
                  setIsOpen(false);
                }}
                className="block w-full text-left px-3 py-2 rounded-md text-dark-brown hover:bg-beige"
              >
                Home
              </button>
              <button
                onClick={() => {
                  navigate('/products');
                  setIsOpen(false);
                }}
                className="block w-full text-left px-3 py-2 rounded-md text-dark-brown hover:bg-beige"
              >
                Products
              </button>
              <button
                onClick={() => {
                  navigate('/services');
                  setIsOpen(false);
                }}
                className="block w-full text-left px-3 py-2 rounded-md text-dark-brown hover:bg-beige"
              >
                Services
              </button>
              <button
                onClick={() => {
                  navigate('/contact');
                  setIsOpen(false);
                }}
                className="block w-full text-left px-3 py-2 rounded-md text-dark-brown hover:bg-beige"
              >
                Contact
              </button>
              {user ? (
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-3 py-2 rounded-md bg-warm-brown text-white hover:bg-dark-brown"
                >
                  Logout
                </button>
              ) : (
                <button
                  onClick={() => {
                    navigate('/login');
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 rounded-md bg-warm-brown text-white hover:bg-dark-brown"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
