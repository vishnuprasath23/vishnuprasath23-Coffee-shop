import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import Toast from '../components/Toast';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate sending message
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setToastMessage('Message sent successfully! We will get back to you soon.');
      setShowToast(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setToastMessage('Failed to send message. Please try again.');
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-serif font-bold text-dark-brown text-center mb-12">
          Contact Us
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-start space-x-4 mb-6">
                <Phone size={32} className="text-warm-brown flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-dark-brown mb-2">
                    Phone
                  </h3>
                  <p className="text-warm-brown">8925658904, 6369142513</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 mb-6">
                <Mail size={32} className="text-warm-brown flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-dark-brown mb-2">
                    Email
                  </h3>
                  <p className="text-warm-brown">vnkvno@gmail.com, vpvishnu1438@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 mb-6">
                <MapPin size={32} className="text-warm-brown flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-dark-brown mb-2">
                    Address
                  </h3>
                  <p className="text-warm-brown">Adithya College opposite, Covai</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock size={32} className="text-warm-brown flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-dark-brown mb-2">
                    Hours
                  </h3>
                  <p className="text-warm-brown">
                    Mon - Fri: 9:00 AM - 6:00 PM
                    <br />
                    Sat - Sun: 10:00 AM - 5:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
            >
              <div>
                <label className="block text-dark-brown font-bold mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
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
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  rows="5"
                  required
                  className="w-full px-4 py-3 border-2 border-beige rounded-lg focus:border-warm-brown focus:outline-none transition resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-warm-brown text-white py-3 rounded-lg font-bold hover:bg-dark-brown transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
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

export default ContactPage;
