import React, { useState } from 'react';
import { FiPlus, FiChevronLeft, FiChevronRight, FiArrowRight } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';

const categories = ['Chair', 'Beds', 'Sofa', 'Lamp'];

const products = {
  Chair: [
    { id: 1, name: 'Sakarias Armchair', price: 392, rating: 5, image: '/assets/c1.jpeg' },
    { id: 2, name: 'Baltsar Chair', price: 299, rating: 5, image: '/assets/c2.jpeg' },
    { id: 3, name: 'Anjay Chair', price: 519, rating: 4, image: '/assets/c3.jpeg' },
    { id: 4, name: 'Nyantuy Chair', price: 921, rating: 5, image: '/assets/c4.jpeg' },
  ],
  Beds: [
    { id: 5, name: 'Luxury King Bed', price: 1299, rating: 5, image: '/assets/b1.jpeg' },
    { id: 6, name: 'Modern Queen Bed', price: 999, rating: 4, image: '/assets/b2.jpeg' },
    { id: 7, name: 'Classic Double Bed', price: 799, rating: 5, image: '/assets/b3.jpeg' },
    { id: 8, name: 'Minimalist Bed', price: 649, rating: 4, image: '/assets/b4.jpeg' },
  ],
  Sofa: [
    { id: 9, name: 'Orange Modern Sofa', price: 1499, rating: 5, image: '/assets/s1.jpeg' },
    { id: 10, name: 'Grey Sectional', price: 1899, rating: 5, image: '/assets/s2.jpeg' },
    { id: 11, name: 'Velvet Loveseat', price: 899, rating: 4, image: '/assets/s3.jpeg' },
    { id: 12, name: 'Leather Couch', price: 2199, rating: 5, image: '/assets/s4.jpeg' },
  ],
  Lamp: [
    { id: 13, name: 'Arc Floor Lamp', price: 199, rating: 5, image: '/assets/l1.jpeg' },
    { id: 14, name: 'Table Lamp', price: 89, rating: 4, image: '/assets/l2.jpeg' },
    { id: 15, name: 'Pendant Light', price: 149, rating: 5, image: '/assets/l3.jpeg' },
    { id: 16, name: 'Desk Lamp', price: 69, rating: 4, image: '/assets/l4.jpeg' },
  ],
};

const BestSelling = () => {
  const [activeTab, setActiveTab] = useState('Chair');

  const currentProducts = products[activeTab] || [];

  return (
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Best Selling Product
          </h2>
          <div className="flex gap-3 flex-wrap justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === category
                    ? 'bg-dark text-white'
                    : 'bg-transparent text-gray-500 border border-gray-200 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 w-12 h-12 rounded-full bg-white shadow-md items-center justify-center text-xl text-gray-700 hover:shadow-lg transition-shadow z-10">
            <FiChevronLeft />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <div className="aspect-square bg-light-gray overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.parentElement.classList.add('bg-gradient-to-br', 'from-gray-100', 'to-gray-200');
                    }}
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs text-gray-400 uppercase tracking-wider">
                    {activeTab}
                  </span>
                  <h3 className="text-lg font-semibold text-gray-900 mt-1 mb-2">
                    {product.name}
                  </h3>
                  <div className="flex gap-0.5 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar
                        key={star}
                        className={`text-sm ${star <= product.rating ? 'text-star' : 'text-gray-200'}`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-gray-900">
                      $ {product.price}
                    </span>
                    <button className="w-9 h-9 rounded-full bg-primary hover:bg-primary-dark text-white flex items-center justify-center transition-colors">
                      <FiPlus />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 w-12 h-12 rounded-full bg-white shadow-md items-center justify-center text-xl text-gray-700 hover:shadow-lg transition-shadow z-10">
            <FiChevronRight />
          </button>
        </div>

        {/* View All */}
        <div className="flex justify-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-base font-medium text-gray-900 hover:gap-3 transition-all"
          >
            View All <FiArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
};

export default BestSelling;
