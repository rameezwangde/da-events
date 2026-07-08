import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import aboutImg from '../assets/images/about.jpg';

export default function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-8">
              "The strongest memories are created when every detail touches the heart."
            </h2>
            <div className="space-y-6 text-gray-400 text-lg">
              <p>
                At DA Events, we believe that an event is more than just a gathering; it's a carefully orchestrated symphony of moments.
              </p>
              <p>
                With years of expertise in crafting bespoke experiences, our team meticulously plans and executes every detail to perfection. From corporate galas to intimate celebrations, we bring your vision to life with creativity, elegance, and precision.
              </p>
            </div>
            <div className="mt-10">
              <a href="#portfolio" className="inline-flex items-center gap-2 text-accent-500 font-semibold hover:text-white transition-colors group">
                <span className="uppercase tracking-widest text-sm">Discover Our Work</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-md ml-auto overflow-hidden">
              <img 
                src={aboutImg} 
                alt="Event Celebration" 
                className="w-full h-full object-cover"
              />
              {/* Pink/Red Overlay */}
              <div className="absolute inset-0 bg-accent-500/20 mix-blend-multiply"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -bottom-8 -left-8 md:bottom-10 md:-left-16 p-6 glass max-w-[250px]">
              <p className="text-white font-medium text-lg leading-snug">
                10+ Years of crafting unforgettable stories.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
