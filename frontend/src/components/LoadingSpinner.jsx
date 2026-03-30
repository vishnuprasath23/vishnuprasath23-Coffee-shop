import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 border-4 border-beige rounded-full"></div>
        <div className="absolute inset-0 border-4 border-transparent border-t-warm-brown rounded-full animate-spin"></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
