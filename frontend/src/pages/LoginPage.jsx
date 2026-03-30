import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api';
import Toast from '../components/Toast';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

    const handleSubmit = async (e) => {
      e.preventDefault();
      setError('');
      setLoading(true);

      try {
        // Mock login success (no backend)
        const mockToken = 'mock-jwt-token-' + Date.now();
        const mockUser = {
          id: Date.now(),
          username: 'Demo User',
          email: formData.email
        };

        localStorage.setItem('token', mockToken);
        localStorage.setItem('user', JSON.stringify(mockUser));

        // Use AuthContext if available
        try {
          const { login: authLogin } = useAuth();
          authLogin(mockToken, mockUser);
        } catch {}

        setShowToast(true);
        setTimeout(() => {
          navigate('/');
        }, 1500);
      } catch (err) {
        setError('Login failed. Please try again.');
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-beige flex items-center justify-center py-12">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <p className="text-5xl mb-4">🍰</p>
          <h1 className="text-3xl font-serif font-bold text-dark-brown">
            Welcome Back
          </h1>
          <p className="text-warm-brown mt-2">
            Sign in to your Sweet Moments account
          </p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-dark-brown font-bold mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="w-full px-4 py-3 border-2 border-beige rounded-lg focus:border-warm-brown focus:outline-none transition"
            />
          </div>

          <div>
            <label className="block text-dark-brown font-bold mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 border-2 border-beige rounded-lg focus:border-warm-brown focus:outline-none transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-warm-brown text-white py-3 rounded-lg font-bold hover:bg-dark-brown transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-dark-brown">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="text-warm-brown font-bold hover:text-dark-brown transition"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>

      {showToast && (
        <Toast
          message="Login successful! Redirecting..."
          type="success"
          onClose={() => setShowToast(false)}
          duration={1500}
        />
      )}
    </div>
  );
};

export default LoginPage;
