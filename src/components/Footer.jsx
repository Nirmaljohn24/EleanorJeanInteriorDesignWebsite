import React from 'react';

const Footer = () => {
  const navigationLinks = [
    'MENU', 'SERVICES', 'PORTFOLIO', 'ABOUT', 'CONTACT', 'BLOG', 'INQUIRE'
  ];

  return (
    <footer className="bg-dark-brown text-white">
      <div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-12 sm:pt-16 md:pt-20">
        <div className="max-w-[1920px] mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-0">
            {[
              '/images/footer-gallery-1.jpg',
              '/images/footer-gallery-2.jpg',
              '/images/footer-gallery-3.jpg',
              '/images/footer-gallery-4.jpg',
              '/images/footer-gallery-5.jpg',
              '/images/footer-gallery-6.jpg'
            ].map((imagePath, i) => (
              <div key={i} className="relative h-32 sm:h-40 md:h-48 lg:h-56 xl:h-64 overflow-hidden">
                <img 
                  src={imagePath}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-10 sm:py-12 md:py-16 lg:py-10">
        <div className="mb-8 sm:mb-10 md:mb-0 md:hidden text-center">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6">
            <div className="absolute inset-0 border-2 border-white/60 rounded-full"></div>
            <div className="absolute inset-2 border border-white/40 rounded-full"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl sm:text-2xl font-sans text-white font-semibold">EJ</span>
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-sans font-bold text-white mb-2 sm:mb-3">ELEANOR JEAN</h3>
          <p className="text-xs sm:text-sm uppercase tracking-wider text-white/70 italic font-sans">interior design</p>
        </div>

        <div className="flex flex-row justify-between items-start gap-4 sm:gap-6 md:grid md:grid-cols-12 md:gap-10 lg:gap-16">
          <div className="md:col-span-3 lg:col-span-3 flex-shrink-0">
            <nav>
              <ul className="space-y-2.5 sm:space-y-3">
                {navigationLinks.map((link, index) => (
                  <li key={index} className="text-left">
                    <a href="#" className="text-white/80 hover:text-white transition-colors duration-300 text-xs sm:text-sm uppercase tracking-wider font-sans">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="hidden md:block md:col-span-6 lg:col-span-6 text-center">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mx-auto mb-4 sm:mb-6">
              <div className="absolute inset-0 border-2 border-white/60 rounded-full"></div>
              <div className="absolute inset-2 border border-white/40 rounded-full"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl sm:text-2xl md:text-3xl font-sans text-white font-semibold">EJ</span>
              </div>
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-sans font-bold text-white mb-2 sm:mb-3">ELEANOR JEAN</h3>
            <p className="text-xs sm:text-sm uppercase tracking-wider text-white/70 italic font-sans">interior design</p>
          </div>

          <div className="md:col-span-3 lg:col-span-3 flex-shrink-0 ml-auto">
            <div className="flex justify-end items-center space-x-3 sm:space-x-4 mb-4 sm:mb-6">
              <a href="#" className="text-white/80 hover:text-white transition-colors duration-300" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                </svg>
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors duration-300" aria-label="Twitter">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                </svg>
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors duration-300" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors duration-300" aria-label="Pinterest">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"/>
                </svg>
              </a>
            </div>
            <div className="text-right">
              <button className="bg-transparent border border-white/60 text-white py-2.5 sm:py-3 px-5 sm:px-6 uppercase tracking-wider hover:bg-white/10 hover:border-white/80 transition-all duration-300 text-xs sm:text-sm font-sans rounded-sm">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-4 sm:py-5 md:py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-white/50 text-[10px] sm:text-xs md:text-sm text-left font-sans">
              COPYRIGHT 2025 ELEANOR JEAN. ALL RIGHTS RESERVED.
            </p>
            <p className="text-white/50 text-[10px] sm:text-xs md:text-sm text-right font-sans">
              MADE BY MEDIAMAX
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

