import React from 'react';

const Blog = () => {
  const blogPosts = [
    {
      subtitle: 'Design Tips',
      title: 'How to Use Green in your Space',
      image: '/images/blog-1.jpg'
    },
    {
      subtitle: 'Organization',
      title: '10 Amazing Hacks for Keeping your Closet Tidy',
      image: '/images/blog-2.jpg'
    },
    {
      subtitle: 'Design',
      title: 'Should You Add a Double Island to your Kitchen?',
      image: '/images/blog-3.jpg'
    }
  ];

  return (
    <section className="bg-white pt-6 sm:pt-8 md:pt-10 lg:pt-12 pb-12 sm:pb-16 md:pb-20 lg:pb-24 px-4 sm:px-6 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
          <p className="text-xs sm:text-sm uppercase tracking-wider text-gray-600 mb-3 sm:mb-4">read the latest</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900">THE BLOG</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {blogPosts.map((post, index) => (
            <article key={index} className="group cursor-pointer">
              <div className="relative h-64 sm:h-72 md:h-80 lg:h-96 mb-4 sm:mb-5 md:mb-6 overflow-hidden rounded-sm">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div>
                <p className="text-xs sm:text-sm uppercase tracking-wider text-gray-500 mb-2 sm:mb-3">
                  {post.subtitle}
                </p>
                <h3 className="text-base sm:text-lg md:text-xl text-gray-900 group-hover:underline transition-all duration-300 leading-snug">
                  {post.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;

