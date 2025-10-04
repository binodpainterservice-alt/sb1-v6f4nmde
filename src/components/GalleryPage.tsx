import React from 'react';
import { Phone } from 'lucide-react';
import FloatingPhoneButton from './FloatingPhoneButton';

const GalleryPage = () => {
  const galleryImages = [
    {
      src: 'https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Modern living room with blue accents',
      category: 'Interior Painting',
    },
    {
      src: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Colorful eclectic living space',
      category: 'Interior Painting',
    },
    {
      src: 'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Contemporary living room with blue sofa',
      category: 'Interior Painting',
    },
    {
      src: 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Minimalist bedroom design',
      category: 'Interior Painting',
    },
    {
      src: 'https://images.pexels.com/photos/2029667/pexels-photo-2029667.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Modern scandinavian living room',
      category: 'Interior Painting',
    },
    {
      src: 'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Exterior house painting',
      category: 'Exterior Painting',
    },
    {
      src: 'https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Wood furniture painting',
      category: 'Wood Painting',
    },
    {
      src: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Metal surface painting',
      category: 'Metal Painting',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="bg-emerald-600 text-white py-2">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center text-sm">
              <span>Service Available in Kharar | Mohali | Chandigarh | Panchkula | Zirakpur</span>
              <div className="hidden md:flex items-center space-x-2">
                <Phone size={16} />
                <span>+9198884-54533</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <img
                src="/image copy.png"
                alt="Binod House Painting"
                className="h-12 w-auto"
              />
              <span className="text-xl font-bold text-gray-900">Binod House Painting</span>
            </div>

            <nav className="hidden lg:flex items-center space-x-8">
              <a href="/" className="text-gray-700 hover:text-emerald-600 transition-colors">Home</a>
              <a href="/about" className="text-gray-700 hover:text-emerald-600 transition-colors">About Us</a>
              <a href="/services" className="text-gray-700 hover:text-emerald-600 transition-colors">Our Services</a>
              <a href="/gallery" className="text-emerald-600 font-medium">Gallery</a>
              <a href="/contact" className="text-gray-700 hover:text-emerald-600 transition-colors">Contact</a>
            </nav>

            <div className="hidden lg:block">
              <a
                href="tel:+9198884-54533"
                className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors"
              >
                +9198884-54533
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-emerald-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">Our Gallery</h1>
          <p className="text-xl text-emerald-100">Showcasing Our Best Work & Transformations</p>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-emerald-600 bg-opacity-0 group-hover:bg-opacity-80 transition-all duration-300 flex items-center justify-center">
                <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-bold text-lg mb-2">{image.category}</h3>
                  <p className="text-sm">{image.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-20 bg-emerald-600 rounded-2xl p-8 lg:p-12 text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Like What You See?
          </h2>
          <p className="text-emerald-100 text-lg mb-8">
            Let us transform your space with the same quality and attention to detail.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+9198884-54533"
              className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              +9198884-54533
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-emerald-600 transition-colors"
            >
              Get Free Quote
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-center">
            <div className="mb-4 lg:mb-0">
              <p className="text-gray-300">Your Trusted Partner for Quality Painting Services in Mohali</p>
            </div>
            
            <div className="flex items-center space-x-3">
              <img
                src="/image copy.png"
                alt="Binod House Painting"
                className="h-12 w-auto"
              />
              <span className="text-xl font-bold text-white">Binod House Painting</span>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2025 Binod House Painting. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
      <FloatingPhoneButton />
    </div>
  );
};

export default GalleryPage;