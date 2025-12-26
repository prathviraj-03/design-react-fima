import React from 'react';
import { FiArrowRight } from 'react-icons/fi';

const Experience = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <div>
          <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-light-gray">
            <img
              src="/assets/s3.jpeg"
              alt="Luxury furniture experience"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.parentElement.classList.add('bg-gradient-to-br', 'from-gray-100', 'to-gray-200');
              }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="text-center lg:text-left">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Experiences
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-6 leading-tight">
            We Provide You The<br />
            Best Experience
          </h2>
          <p className="text-base text-gray-500 leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
            You don't have to worry about the result because all of these
            interiors are made by people who are professionals in their fields
            with an elegant and luxurious style and with premium quality
            materials.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-base font-medium text-primary hover:gap-3 transition-all"
          >
            More Info <FiArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Experience;
