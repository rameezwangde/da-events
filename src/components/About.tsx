import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import aboutImg from '../assets/images/about.jpg';

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  const titleText = "The strongest memories are created when every detail touches the heart.";
  const words = titleText.split(" ");

  return (
    <section ref={containerRef} id="about" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Text Content */}
          <div>
            <motion.h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-10 flex flex-wrap gap-x-3 gap-y-2">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h2>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              className="space-y-6 text-gray-400 text-lg md:text-xl max-w-lg"
            >
              <p>
                At DA Events, we believe that an event is more than just a gathering; it's a carefully orchestrated symphony of moments.
              </p>
              <p>
                With years of expertise in crafting bespoke experiences, our team meticulously plans and executes every detail to perfection. From corporate galas to intimate celebrations, we bring your vision to life with creativity, elegance, and precision.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
              className="mt-12"
            >
              <a href="#portfolio" className="inline-flex items-center gap-4 text-white font-semibold hover:text-accent-500 transition-colors group">
                <span className="uppercase tracking-widest text-sm relative">
                  Discover Our Work
                  <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-accent-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </span>
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-accent-500 transition-colors">
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            </motion.div>
          </div>

          {/* Image Content with Parallax */}
          <div className="relative h-[600px] lg:h-[800px] w-full max-w-lg ml-auto rounded-[2rem] overflow-hidden group">
            <motion.div style={{ y: imageY }} className="absolute inset-[-20%] w-[140%] h-[140%]">
              <img 
                src={aboutImg} 
                alt="Event Celebration" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
            </motion.div>
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-accent-500/10 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-black/20 to-transparent" />
            
            {/* Decorative Element */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.5, ease: "backOut" }}
              className="absolute bottom-10 -left-6 md:-left-12 p-8 glass rounded-2xl max-w-[280px] shadow-2xl backdrop-blur-xl border-white/20"
            >
              <div className="text-accent-500 text-5xl font-black mb-2">10+</div>
              <p className="text-white font-medium text-lg leading-snug">
                Years of crafting unforgettable stories and award-winning events.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
