import React from 'react';
import { Phone, Award, Users, Clock, Shield, Heart } from 'lucide-react';
import FloatingPhoneButton from './FloatingPhoneButton';

const AboutUs = () => {
  const values = [
    {
      icon: <Award className="w-12 h-12 text-emerald-600" />,
      title: 'Quality Excellence',
      description: 'We use only premium materials and maintain the highest standards in every project.',
    },
    {
      icon: <Users className="w-12 h-12 text-emerald-600" />,
      title: 'Expert Team',
      description: 'Our skilled professionals bring years of experience and craftsmanship to your project.',
    },
    {
      icon: <Clock className="w-12 h-12 text-emerald-600" />,
      title: 'Timely Delivery',
      description: 'We respect your time and complete projects within agreed timelines.',
    },
    {
      icon: <Shield className="w-12 h-12 text-emerald-600" />,
      title: 'Guaranteed Work',
      description: 'All our work comes with quality assurance and customer satisfaction guarantee.',
    },
    {
      icon: <Heart className="w-12 h-12 text-emerald-600" />,
      title: 'Customer First',
      description: 'Your satisfaction is our priority, and we go above and beyond to exceed expectations.',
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
              <a href="/about" className="text-emerald-600 font-medium">About Us</a>
              <a href="/services" className="text-gray-700 hover:text-emerald-600 transition-colors">Our Services</a>
              <a href="/gallery" className="text-gray-700 hover:text-emerald-600 transition-colors">Gallery</a>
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
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-emerald-100">Your Trusted Painting Partner in Mohali</p>
        </div>
      </div>

      {/* About Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Transforming Spaces with <span className="text-emerald-600">Excellence</span>
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              At Binod House Painting and Services, we're dedicated to infusing your spaces with vibrancy and top-notch quality in Mohali and beyond. Our expertise spans across Chandigarh, Kharar, Panchkula, and Zirakpur, aiming to revitalize your homes and commercial spaces with unparalleled painting solutions.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              With years of experience in the industry, we understand that every brushstroke matters. Our commitment to excellence is unwavering, with every project meticulously executed to ensure your utmost satisfaction. We don't just paint walls; we craft the backdrop for your life's most cherished moments.
            </p>
            <div className="pt-4">
              <a
                href="tel:+9198884-54533"
                className="inline-block bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-emerald-700 transition-colors shadow-lg"
              >
                Get Free Quote
              </a>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Professional painting work"
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
          </div>
        </div>

        {/* Our Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-emerald-600">Values</span>
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              These core values guide everything we do and ensure exceptional service delivery.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-2xl text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-700">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-emerald-600 rounded-2xl p-8 lg:p-12 text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Transform Your Space?
          </h2>
          <p className="text-emerald-100 text-lg mb-8">
            Contact us today for a free consultation and let's bring your vision to life.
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
              Contact Us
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

export default AboutUs;