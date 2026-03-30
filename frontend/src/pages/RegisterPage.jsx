import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/api';
import Toast from '../components/Toast';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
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

      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return;
      }

      setLoading(true);

      try {
        // Mock registration success (no backend)
        const mockUser = {
          id: Date.now(),
          username: formData.username,
          email: formData.email
        };
        const mockToken = 'mock-jwt-token-' + Date.now();

        localStorage.setItem('token', mockToken);
        localStorage.setItem('user', JSON.stringify(mockUser));

        setShowToast(true);
        setTimeout(() => {
          navigate('/login');
        }, 1500);
      } catch (err) {
        setError('Registration failed. Please try again.');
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
            Join Us
          </h1>
          <p className="text-warm-brown mt-2">
            Create your Sweet Moments account
          </p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-dark-brown font-bold mb-2">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Your name"
              required
              className="w-full px-4 py-3 border-2 border-beige rounded-lg focus:border-warm-brown focus:outline-none transition"
            />
          </div>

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

          <div>
            <label className="block text-dark-brown font-bold mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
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
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-dark-brown">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-warm-brown font-bold hover:text-dark-brown transition"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>

      {showToast && (
        <Toast
          message="Account created! Redirecting to login..."
          type="success"
          onClose={() => setShowToast(false)}
          duration={1500}
        />
      )}
    </div>
  );
};

export default RegisterPage;
