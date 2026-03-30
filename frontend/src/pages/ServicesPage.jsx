import React from 'react';
import { Cake, Gift, Truck } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      icon: <Cake size={40} className="text-warm-brown" />,
      title: 'Custom Cakes',
      description: 'Design your perfect custom cake for any occasion. Our expert bakers will bring your vision to life.',
    },
    {
      icon: <Gift size={40} className="text-warm-brown" />,
      title: 'Gift Boxes',
      description: 'Beautiful gift boxes for your loved ones. Perfect for birthdays, anniversaries, and celebrations.',
    },
    {
      icon: <Truck size={40} className="text-warm-brown" />,
      title: 'Delivery Service',
      description: 'Fast and reliable delivery service. Get your favorite desserts delivered to your doorstep.',
    },
  ];

  return (
    <div className="min-h-screen bg-cream py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-serif font-bold text-dark-brown text-center mb-12">
          Our Services
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transform hover:scale-105 transition animate-slideUp"
            >
              <div className="flex justify-center mb-4">{service.icon}</div>
              <h3 className="text-2xl font-serif font-bold text-dark-brown mb-4">
                {service.title}
              </h3>
              <p className="text-warm-brown text-lg">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-white rounded-2xl shadow-lg p-12 text-center">
          <h2 className="text-3xl font-serif font-bold text-dark-brown mb-4">
            Ready to Order?
          </h2>
          <p className="text-warm-brown text-lg mb-8">
            Call: 8925658904, 6369142513 | Email: vnkvno@gmail.com, vpvishnu1438@gmail.com
          </p>
          <a href="tel:8925658904" className="inline-block bg-warm-brown text-white px-8 py-4 rounded-lg font-bold hover:bg-dark-brown transition">
            Call Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
