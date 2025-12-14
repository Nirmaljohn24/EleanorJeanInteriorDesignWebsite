import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Email submitted:', email);
  };

  return (
    <section className="bg-beige pt-6 sm:pt-8 md:pt-10 lg:pt-12 pb-12 sm:pb-16 md:pb-20 lg:pb-24 px-4 sm:px-6 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center">
          <div className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] overflow-hidden rounded-sm">
            <div className="absolute inset-0 bg-cover bg-center opacity-50" style={{
              backgroundImage: 'url(/images/newsletter-bg.jpg)'
            }}></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white/20 select-none">FREE</span>
            </div>
          </div>

          <div className="px-2 sm:px-0">
            <p className="text-xs sm:text-sm uppercase tracking-wider text-gray-600 mb-3 sm:mb-4">FREE DOWNLOAD</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-gray-900 mb-5 sm:mb-6 md:mb-8 leading-tight">
              PERFECT PAINT COLOR GUIDE
            </h2>
            <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8 md:mb-10">
              Discover the perfect paint colors for your home with our comprehensive guide. Get expert tips, color combinations, and inspiration to transform your space.
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full px-4 sm:px-5 py-3 sm:py-3.5 border-2 border-gray-300 focus:outline-none focus:border-gray-900 bg-white text-gray-900 text-sm sm:text-base transition-all duration-300"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-dark-brown text-white py-3 sm:py-3.5 px-6 sm:px-8 uppercase tracking-wider hover:bg-dark-brown/90 transition-all duration-300 text-sm sm:text-base font-semibold"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;

