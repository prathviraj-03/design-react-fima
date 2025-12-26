import React from 'react';
import { FiArrowRight } from 'react-icons/fi';

const features = [
  {
    title: 'Luxury facilities',
    description: 'The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities.',
  },
  {
    title: 'Affordable Price',
    description: 'You can get a workspace at the highest quality at an affordable price and still enjoy the facilities that are very far from.',
  },
  {
    title: 'Many Choices',
    description: 'We provide many unique work space choices so that you can choose the workspace to your liking.',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-4 gap-12 items-center">
        {/* Title */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Why<br />Choosing Us
          </h2>
        </div>

        {/* Features */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">
                {feature.description}
              </p>
              <a 
                href="#" 
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
              >
                More info <FiArrowRight />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
