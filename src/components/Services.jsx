import React from 'react';

const Services = () => {
  const services = [
    {
      number: '01',
      title: 'NEW BUILDS',
      image: '/images/services-1.jpg'
    },
    {
      number: '02',
      title: 'RENOVATIONS',
      image: '/images/services-2.jpg'
    },
    {
      number: '03',
      title: 'DESIGN CONSULTS',
      image: '/images/services-3.jpg'
    }
  ];

  return (
    <section className="bg-beige pt-6 sm:pt-8 md:pt-10 lg:pt-2 pb-12 sm:pb-16 md:pb-20 lg:pb-24 px-4 sm:px-6 md:px-8 lg:px-12">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div key={index} className={`group cursor-pointer ${
              index === 0 ? 'mt-0 sm:mt-0 md:mt-0 lg:mt-0' : 
              index === 1 ? 'mt-2 sm:mt-4 md:mt-8 lg:mt-12' : 
              'mt-4 sm:mt-8 md:mt-4 lg:mt-6'
            }`}>
              <div className="relative h-64 sm:h-72 md:h-80 lg:h-96 mb-4 sm:mb-5 md:mb-6 overflow-hidden rounded-sm">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <p className="text-gray-700 text-xs sm:text-sm md:text-base font-medium">
                <span className="text-gray-500">.{service.number}</span> {service.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

