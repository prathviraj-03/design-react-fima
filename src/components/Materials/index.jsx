import React from 'react';
import { FiArrowRight } from 'react-icons/fi';

const Materials = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
        {/* Content */}
        <div className="text-center lg:text-left order-2 lg:order-1">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Materials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-6 leading-tight">
            Very Serious<br />
            Materials For Making<br />
            Furniture
          </h2>
          <p className="text-base text-gray-500 leading-relaxed mb-8">
            Because panto was very serious about designing furniture for our
            environment, using a very expensive and famous capital but at a
            relatively low price.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-base font-medium text-primary hover:gap-3 transition-all"
          >
            More Info <FiArrowRight />
          </a>
        </div>

        {/* Images Grid */}
        <div className="lg:col-span-2 order-1 lg:order-2 grid grid-cols-2 gap-4">
          <div className="row-span-2 rounded-2xl overflow-hidden bg-light-gray">
            <img
              src="/assets/d1.jpeg"
              alt="Premium materials"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.parentElement.classList.add('bg-gradient-to-br', 'from-gray-100', 'to-gray-200', 'min-h-[300px]');
              }}
            />
          </div>
          <div className="rounded-2xl overflow-hidden bg-light-gray aspect-square">
            <img
              src="/assets/d2.jpeg"
              alt="Furniture crafting"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.parentElement.classList.add('bg-gradient-to-br', 'from-gray-100', 'to-gray-200');
              }}
            />
          </div>
          <div className="rounded-2xl overflow-hidden bg-light-gray aspect-square">
            <img
              src="/assets/d3.jpeg"
              alt="Interior design"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.parentElement.classList.add('bg-gradient-to-br', 'from-gray-100', 'to-gray-200');
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Materials;
