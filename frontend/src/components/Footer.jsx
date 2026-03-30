import React from 'react';
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-brown text-cream py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Branding */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">🍰 Sweet Moments</h3>
            <p className="text-beige">
              Premium handcrafted desserts made with love and the finest ingredients.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-xl mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone size={18} />
                <span>8925658904, 6369142513</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={18} />
                <span>vnkvno@gmail.com, vpvishnu1438@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={18} />
                <span>Adithya College opposite, Covai</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-bold text-xl mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="hover:text-warm-brown transition transform hover:scale-110"
              >
                <Facebook size={24} />
              </a>
              <a
                href="#"
                className="hover:text-warm-brown transition transform hover:scale-110"
              >
                <Instagram size={24} />
              </a>
              <a
                href="#"
                className="hover:text-warm-brown transition transform hover:scale-110"
              >
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-warm-brown my-8"></div>

        {/* Copyright */}
        <div className="text-center text-beige">
          <p>&copy; 2024 Sweet Moments Bakery. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
