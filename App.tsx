import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedWork from './components/FeaturedWork';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-[#1A1A1A] text-white selection:bg-accent selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <FeaturedWork />
        <Portfolio />
        <Services />
        <About />
        <Contact />
      </main>
    </div>
  );
}

export default App;
