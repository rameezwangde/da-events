import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroImg from '../assets/images/hero.jpg';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center overflow-hidden">
      {/* Background Image with Light Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImg} 
          alt="Hero Background" 
          className="w-full h-full object-cover scale-105"
        />
        {/* Reduced overlay opacity so the background is clearly visible */}
        <div className="absolute inset-0 bg-black/30 bg-gradient-to-t from-background via-black/20 to-transparent"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-50 mix-blend-screen overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 8 + 2 + 'px',
              height: Math.random() * 8 + 2 + 'px',
              backgroundColor: ['#ff2d55', '#3b82f6', '#10b981', '#f59e0b'][Math.floor(Math.random() * 4)],
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
            }}
            animate={{
              y: [0, -Math.random() * 100 - 50],
              x: [0, (Math.random() - 0.5) * 50],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Content - Left Aligned */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between">
        <div className="max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold text-white tracking-tight leading-[1.1] mb-6 text-left"
          >
            Transforming brands through creative ingenuity.
          </motion.h1>
        </div>

        {/* Large Arrow Icon */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          className="hidden md:flex items-center justify-center mt-12 md:mt-0"
        >
          <div className="w-32 h-32 md:w-48 md:h-48 flex items-center justify-center border-l-2 border-t-2 border-white/20 rotate-45 transform">
            <ArrowRight className="w-16 h-16 md:w-24 md:h-24 text-white -rotate-45" strokeWidth={1} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
