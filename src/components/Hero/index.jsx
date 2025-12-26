import React, { useState, useEffect } from 'react';
import { FiSearch } from 'react-icons/fi';

const bgImages = [
  '/assets/hero1.jpeg',
  '/assets/hero2.jpeg',
  '/assets/hero3.jpeg',
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bgImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background Images */}
      {bgImages.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url('${img}')` }}
        />
      ))}
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/70 to-dark/60"></div>
      
      <div className="container mx-auto px-4 py-24 relative z-10">
        {/* Content - Centered */}
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Make Your Interior More
            Minimalistic & Modern
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-lg mx-auto">
            Turn your room with panto into a lot more minimalist
            and modern with ease and speed
          </p>
          
          {/* Search Box */}
          <div className="flex items-center bg-white/10 rounded-full p-2 max-w-md mx-auto">
            <input 
              type="text" 
              placeholder="Search furniture"
              className="flex-1 bg-transparent border-none text-white px-4 py-3 outline-none placeholder:text-gray-400"
            />
            <button className="bg-primary hover:bg-primary-dark text-white w-12 h-12 rounded-full flex items-center justify-center text-xl transition-colors">
              <FiSearch />
            </button>
          </div>

          {/* Indicators */}
          <div className="flex gap-2 mt-8 justify-center">
            {bgImages.map((_, index) => (
              <span
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full cursor-pointer transition-colors ${
                  index === currentSlide ? 'bg-primary' : 'bg-gray-500 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
