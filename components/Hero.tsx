import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f]">
      {/* Floating Orb Animation */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-gradient-to-r from-accent to-transparent rounded-full opacity-10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-6 z-10 w-full">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold leading-tight mb-6"
          >
            Boss – <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent2">Graphic Designer</span> Creating Modern Visuals.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-300 mb-10 max-w-xl"
          >
            Branding, Social Media Designs, Posters, UI Graphics & Custom Creative Work designed to make you stand out.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a href="#portfolio">
              <button className="px-10 py-4 bg-accent text-black rounded-full font-bold text-lg hover:shadow-[0_10px_30px_rgba(0,229,255,0.3)] hover:-translate-y-1 transition-all duration-300">
                View My Portfolio →
              </button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
