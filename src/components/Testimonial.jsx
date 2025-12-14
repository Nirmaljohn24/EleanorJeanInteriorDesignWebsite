import React from 'react';

const Testimonial = () => {
  return (
    <section className="bg-beige pt-6 sm:pt-8 md:pt-10 lg:pt-12 pb-12 sm:pb-16 md:pb-20 lg:pb-24 px-4 sm:px-6 md:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs sm:text-sm uppercase tracking-wider text-gray-900 mb-6 sm:mb-8 md:mb-10 font-sans">
          WHAT OUR CLIENTS ARE SAYING
        </p>

        <blockquote className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-serif text-gray-900 mb-8 sm:mb-10 md:mb-12 lg:mb-16 leading-relaxed sm:leading-loose px-4 sm:px-6">
          "Our home went from being a place that caused me stress to being an absolute refuge. I never want to leave."
        </blockquote>

        <div className="flex items-center justify-center space-x-3 sm:space-x-4 md:space-x-6 px-4">
          <button className="flex items-center space-x-2 text-gray-900 hover:text-gray-700 transition-colors duration-300 font-sans text-xs sm:text-sm uppercase tracking-wider">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>PREVIOUS</span>
          </button>
          <span className="text-gray-400 h-4 sm:h-5">|</span>
          <button className="flex items-center space-x-2 text-gray-900 hover:text-gray-700 transition-colors duration-300 font-sans text-xs sm:text-sm uppercase tracking-wider">
            <span>NEXT</span>
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;

