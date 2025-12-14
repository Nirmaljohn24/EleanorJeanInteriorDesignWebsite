import React from 'react';

const Introduction = () => {
  return (
    <section className="bg-beige pt-6 sm:pt-8 md:pt-10 lg:pt-12 pb-12 sm:pb-16 md:pb-20 lg:pb-4 px-4 sm:px-6 md:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6 sm:mb-8 md:mb-10 lg:mb-12">
          <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mx-auto border-2 border-gray-800 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-110" style={{
            borderRadius: '50%'
          }}>
            <span className="text-2xl sm:text-3xl md:text-4xl font-serif text-gray-800">EJ</span>
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-gray-900 mb-6 sm:mb-8 md:mb-10 px-4 leading-tight sm:leading-snug">
          Cozy homes designed to be lived in and loved.
        </h2>

        <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed mb-8 sm:mb-10 md:mb-12 max-w-2xl mx-auto px-4 sm:px-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
        </p>

        <a href="#" className="inline-block text-gray-900  text-sm sm:text-base md:text-lg uppercase tracking-wider border-b-2 border-gray-900 pb-1 transition-all duration-300 hover:opacity-70">
          SEE THE WORK
        </a>
      </div>
    </section>
  );
};

export default Introduction;

