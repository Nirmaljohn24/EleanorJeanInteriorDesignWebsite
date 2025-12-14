import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import Services from './components/Services';
import About from './components/About';
import Testimonial from './components/Testimonial';
import FeaturedProject from './components/FeaturedProject';
import Blog from './components/Blog';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Introduction />
      <Services />
      <About />
      <Testimonial />
      <FeaturedProject />
      <Blog />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;

