import React, { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { SOCIAL_LINKS } from '../constants';
import { Send } from 'lucide-react';

const Contact: React.FC = () => {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Message sent! Boss will contact you soon 🚀');
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-t from-black to-[#1A1A1A]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-12"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent2">
            Get a Custom Quote
          </span>
        </motion.h2>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-6 text-left"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-gray-400 ml-1">Name</label>
              <input
                type="text"
                id="name"
                placeholder="Your Name"
                required
                className="w-full p-4 bg-[#222] border border-gray-800 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-white"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-gray-400 ml-1">Email</label>
              <input
                type="email"
                id="email"
                placeholder="Email Address"
                required
                className="w-full p-4 bg-[#222] border border-gray-800 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-white"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="whatsapp" className="text-sm font-medium text-gray-400 ml-1">WhatsApp (Optional)</label>
            <input
              type="text"
              id="whatsapp"
              placeholder="+92 300 1234567"
              className="w-full p-4 bg-[#222] border border-gray-800 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-white"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-gray-400 ml-1">Project Details</label>
            <textarea
              id="message"
              rows={6}
              placeholder="Tell me about your project, budget, and timeline..."
              required
              className="w-full p-4 bg-[#222] border border-gray-800 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-white resize-none"
            ></textarea>
          </div>

          <div className="text-center pt-4">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-10 py-4 bg-accent text-black rounded-full font-bold text-lg hover:shadow-[0_10px_30px_rgba(0,229,255,0.3)] hover:-translate-y-1 transition-all duration-300"
            >
              Send Message <Send size={20} />
            </button>
          </div>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 flex justify-center space-x-8"
        >
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              className="text-gray-400 hover:text-accent hover:-translate-y-2 transition-all duration-300"
              aria-label={link.platform}
            >
              <link.icon size={32} />
            </a>
          ))}
        </motion.div>
        
        <div className="mt-12 text-gray-600 text-sm">
          &copy; {new Date().getFullYear()} Boss Design. All rights reserved.
        </div>
      </div>
    </section>
  );
};

export default Contact;
