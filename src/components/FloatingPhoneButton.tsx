import React from 'react';
import { Phone } from 'lucide-react';

const FloatingPhoneButton = () => {
  return (
    <a
      href="tel:+919888454533"
      className="fixed bottom-6 right-6 z-50 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 animate-pulse"
      aria-label="Call us now"
    >
      <Phone className="w-6 h-6" />
    </a>
  );
};

export default FloatingPhoneButton;