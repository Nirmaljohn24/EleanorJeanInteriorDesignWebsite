import React from 'react';

const FeaturedProject = () => {
  return (
    <section className="relative">
      <div className="grid grid-cols-1 md:grid-cols-5">
        <div className="relative h-[400px] sm:h-[500px] md:h-[600px] lg:h-screen overflow-hidden group md:col-span-2">
          <img 
            src="/images/featured-project-1.jpg" 
            alt="Mountain landscape"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div className="relative h-[400px] sm:h-[500px] md:h-[600px] lg:h-screen overflow-hidden group md:col-span-3">
          <img 
            src="/images/featured-project-2.jpg" 
            alt="Interior space"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 lg:bottom-12 lg:right-12 text-white z-10">
            <p className="text-[10px] sm:text-xs md:text-sm uppercase tracking-wider mb-1 sm:mb-2 opacity-90">NEW PROJECT</p>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-serif leading-tight">MAIN STREET HOUSE</p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProject;

