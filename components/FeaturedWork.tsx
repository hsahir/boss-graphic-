import React from 'react';
import { motion } from 'framer-motion';
import { FEATURED_PROJECTS } from '../constants';

const FeaturedWork: React.FC = () => {
  return (
    <section id="featured" className="py-24 md:py-32 bg-[#1A1A1A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent2">
            Featured Projects
          </span>
        </motion.h2>

        <div className="relative w-full overflow-x-auto no-scrollbar pb-10">
          <div className="flex space-x-8 px-4 md:px-0 min-w-max md:min-w-0 md:grid md:grid-cols-3">
            {FEATURED_PROJECTS.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="w-80 md:w-auto flex-shrink-0 group relative rounded-2xl overflow-hidden cursor-pointer"
              >
                <div className="aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-xl font-bold text-accent mb-1">{project.title}</h3>
                  <p className="text-gray-300 text-sm">{project.category}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
