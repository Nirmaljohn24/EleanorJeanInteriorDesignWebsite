import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-[500px] sm:h-[600px] md:h-[700px] lg:h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/images/hero-bg.jpg)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/40"></div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 md:px-8 lg:px-12 w-full">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-serif text-white mb-4 sm:mb-6 md:mb-8 max-w-5xl mx-auto leading-tight sm:leading-snug">
          We create spaces that feel cozy and comfortable.
        </h2>
      </div>

      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 lg:bottom-12 left-1/2 transform -translate-x-1/2 z-10 px-4">
        <p className="text-white/80 text-[10px] sm:text-xs md:text-sm font-light tracking-wider">est. 2015 - Aspen, CO</p>
      </div>
    </section>
  );
};

export default Hero;

