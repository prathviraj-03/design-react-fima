import React from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';

const testimonials = [
  {
    id: 1,
    name: 'Bang Upin',
    review: 'Terima kasih Panto, pelayanan sangat memuaskan dan pilihan produknya lengkap sekali!',
    rating: 5,
    image: '/assets/b1.jpeg',
    avatar: '/assets/b2.jpeg',
  },
  {
    id: 2,
    name: 'Ibuk Sukijan',
    review: 'Makasih Panto, aku sangat senang dengan barang-barangnya yang sangat berkualitas!',
    rating: 5,
    image: '/assets/s1.jpeg',
    avatar: '/assets/s2.jpeg',
  },
  {
    id: 3,
    name: 'Mpok Ina',
    review: 'Ternyata setelah pakai furniture dari Panto, rumah saya jadi lebih indah!',
    rating: 5,
    image: '/assets/l1.jpeg',
    avatar: '/assets/l2.jpeg',
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Our Client Reviews
          </h2>
        </div>

        {/* Testimonials */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 w-12 h-12 rounded-full bg-white shadow-md items-center justify-center text-xl text-gray-700 hover:shadow-lg transition-shadow z-10">
            <FiChevronLeft />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="relative rounded-3xl overflow-hidden aspect-[3/4]"
              >
                {/* Background Image */}
                <div className="absolute inset-0 bg-light-gray">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.parentElement.classList.add('bg-gradient-to-br', 'from-blue-100', 'to-blue-200');
                    }}
                  />
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  {/* Oval Avatar */}
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary mb-4 mx-auto">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.classList.add('bg-primary', 'flex', 'items-center', 'justify-center');
                        e.target.parentElement.innerHTML = `<span class="text-white font-bold text-xl">${testimonial.name.charAt(0)}</span>`;
                      }}
                    />
                  </div>
                  
                  {/* Name */}
                  <h4 className="text-lg font-semibold mb-2 text-center">
                    {testimonial.name}
                  </h4>
                  
                  {/* Review */}
                  <p className="text-sm text-white/80 leading-relaxed mb-4 text-center">
                    "{testimonial.review}"
                  </p>
                  
                  {/* Stars */}
                  <div className="flex gap-1 justify-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar key={star} className="text-star text-sm" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 w-12 h-12 rounded-full bg-white shadow-md items-center justify-center text-xl text-gray-700 hover:shadow-lg transition-shadow z-10">
            <FiChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
