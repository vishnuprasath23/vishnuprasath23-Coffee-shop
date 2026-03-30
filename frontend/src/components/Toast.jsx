import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
  const Icon = type === 'success' ? CheckCircle : AlertCircle;

  return (
    <div
      className={`fixed bottom-4 right-4 ${bgColor} text-white rounded-lg shadow-lg p-4 flex items-center space-x-3 animate-slideUp z-50`}
    >
      <Icon size={24} />
      <span>{message}</span>
      <button
        onClick={onClose}
        className="ml-4 hover:bg-white hover:bg-opacity-20 rounded-full p-1"
      >
        <X size={18} />
      </button>
    </div>
  );
};

export default Toast;
