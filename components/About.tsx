import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.5)] border border-accent/20">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80"
                alt="Boss Portrait"
                className="w-full h-[600px] object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -z-10 -bottom-10 -left-10 w-full h-full border-2 border-accent/20 rounded-3xl hidden md:block"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">About Boss</h2>
            <p className="text-xl text-gray-300 mb-6 leading-relaxed">
              Main <strong>Boss</strong> hoon, and I craft clean, modern, and high-impact designs for brands & creators all over the world.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              With 4+ years of experience turning ideas into bold visual stories, I specialize in modern branding, social media growth visuals, and thumbnail psychology that drives clicks.
            </p>
            
            <div className="flex flex-wrap gap-3 mb-10">
              {SKILLS.map((skill, index) => (
                <span 
                  key={index}
                  className="px-6 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold border border-accent/20 hover:bg-accent/20 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>

            <a href="#contact" className="inline-block border-b-2 border-accent text-white pb-1 hover:text-accent transition-colors">
              Read More About My Process
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
