import React from 'react';

const About = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[600px] md:min-h-screen">
        <div className="relative flex items-center justify-center p-6 sm:p-8 md:p-10 lg:p-12 min-h-[400px] sm:min-h-[500px] md:min-h-screen">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
            style={{
              backgroundImage: 'url(/images/footer-gallery-4.jpg)',
            }}
          ></div>
          <img 
            src="/images/about-main.jpg" 
            alt="Eleanor Jean"
            className="w-full max-w-[280px] sm:max-w-xs md:max-w-sm lg:max-w-md h-auto object-cover relative z-10 drop-shadow-2xl"
          />
        </div>

        <div className="bg-dark-brown text-white flex items-center pt-6 sm:pt-8 md:pt-10 lg:pt-12 pb-12 sm:pb-16 md:pb-20 lg:pb-24 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <div className="max-w-lg w-full mx-auto md:mx-0">
            <p className="text-xs sm:text-sm uppercase tracking-wider text-white/70 mb-3 sm:mb-4">designer + founder</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif mb-5 sm:mb-6 md:mb-8 leading-tight">ELEANOR JEAN</h2>
            <p className="text-white/90 text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8 md:mb-10">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <a href="#" className="inline-block text-white  text-sm sm:text-base md:text-lg uppercase tracking-wider border-b-2 border-white pb-1 transition-all duration-300 hover:opacity-80">
              READ MY STORY
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

