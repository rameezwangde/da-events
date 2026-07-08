import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import heroImg from '../assets/images/hero.jpg';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const words = "Transforming brands through".split(" ");
  const highlightWords = "creative ingenuity.".split(" ");

  return (
    <section 
      ref={containerRef}
      id="home" 
      className="relative h-screen w-full flex items-center overflow-hidden bg-black"
    >
      {/* Background Image with Parallax & Advanced Overlays */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img 
            src={heroImg} 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        {/* Complex Gradient Overlays */}
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        
        {/* Accent Glow */}
        <div className="absolute top-1/4 -left-1/4 w-[50vw] h-[50vw] bg-accent-500/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
      </motion.div>

      {/* Modern Grid Pattern Overlay */}
      <div className="absolute inset-0 z-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjAuNSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')] mix-blend-overlay" />

      {/* Floating Orbs instead of Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`orb-${i}`}
            className="absolute rounded-full blur-[80px]"
            style={{
              width: `${Math.random() * 300 + 150}px`,
              height: `${Math.random() * 300 + 150}px`,
              backgroundColor: ['rgba(255, 45, 85, 0.4)', 'rgba(59, 130, 246, 0.3)', 'rgba(139, 92, 246, 0.3)'][i],
              left: `${Math.random() * 80 + 10}%`,
              top: `${Math.random() * 80 + 10}%`,
            }}
            animate={{
              y: [0, -Math.random() * 100 - 50, 0],
              x: [0, (Math.random() - 0.5) * 100, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: Math.random() * 10 + 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between">
        <div className="max-w-4xl relative">
          
          {/* Decorative Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
              <Sparkles className="w-4 h-4 text-accent-500" />
            </span>
            <span className="text-sm uppercase tracking-widest text-gray-300 font-medium">
              Elevating Experiences
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-bold text-white tracking-tighter leading-[1.05] mb-8">
            <div className="flex flex-wrap gap-x-4 gap-y-2 overflow-hidden">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                    delay: i * 0.1,
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-x-4 gap-y-2 overflow-hidden mt-2 pb-2">
              {highlightWords.map((word, i) => (
                <motion.span
                  key={`hi-${i}`}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                    delay: (words.length + i) * 0.1,
                  }}
                  className={`inline-block ${i === 1 ? 'text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-orange-400' : ''}`}
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-wrap items-center gap-6 mt-12"
          >
            <button className="group relative px-8 py-4 bg-white text-black font-semibold rounded-full overflow-hidden flex items-center gap-2 hover:gap-4 transition-all duration-300">
              <span className="relative z-10">Explore Our Work</span>
              <ArrowRight className="w-5 h-5 relative z-10" />
              <div className="absolute inset-0 bg-gray-200 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </button>
            
            <button className="px-8 py-4 text-white font-medium hover:text-accent-500 transition-colors flex items-center gap-2 group">
              <span>Watch Reel</span>
              <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm group-hover:border-accent-500 group-hover:bg-accent-500/10 transition-all">
                <div className="w-0 h-0 border-t-4 border-t-transparent border-l-[6px] border-l-current border-b-4 border-b-transparent ml-1" />
              </div>
            </button>
          </motion.div>
        </div>

        {/* Abstract Creative Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.8 }}
          className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border border-white/10 rounded-full"
              style={{ borderStyle: 'dashed' }}
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 border border-white/20 rounded-full"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className="w-32 h-32 md:w-40 md:h-40 rounded-full glass flex items-center justify-center relative overflow-hidden group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-accent-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <ArrowRight className="w-12 h-12 text-white -rotate-45 group-hover:rotate-0 transition-transform duration-500" strokeWidth={1} />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-white/50">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 overflow-hidden relative">
          <motion.div 
            animate={{ y: [0, 48, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-1/2 bg-white absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
}
