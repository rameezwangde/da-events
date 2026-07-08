import { motion } from 'framer-motion';

const clients = [
  { id: 1, name: 'Google' },
  { id: 2, name: 'Microsoft' },
  { id: 3, name: 'Amazon' },
  { id: 4, name: 'Netflix' },
  { id: 5, name: 'Spotify' },
  { id: 6, name: 'Tesla' },
  { id: 7, name: 'Nike' },
  { id: 8, name: 'Apple' },
];

const duplicatedClientsRow1 = [...clients, ...clients, ...clients];
const duplicatedClientsRow2 = [...clients].reverse();
const duplicatedClientsRow2Extended = [...duplicatedClientsRow2, ...duplicatedClientsRow2, ...duplicatedClientsRow2];

export default function Clients() {
  return (
    <section id="clients" className="py-24 bg-black border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-accent-500 font-semibold tracking-widest uppercase text-sm mb-4"
        >
          Trusted By
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-white"
        >
          Brands that believe in us
        </motion.h2>
      </div>

      <div className="relative w-full flex flex-col gap-8 -rotate-2 scale-110">
        
        {/* Row 1 - Moves Left */}
        <div className="flex w-[300%]">
          <motion.div 
            animate={{ x: ["0%", "-33.333333%"] }}
            transition={{ ease: "linear", duration: 30, repeat: Infinity }}
            className="flex gap-8"
          >
            {duplicatedClientsRow1.map((client, index) => (
              <div 
                key={`row1-${client.id}-${index}`}
                className="px-12 py-6 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm whitespace-nowrap group hover:bg-white transition-colors duration-500 hover:scale-105 cursor-pointer"
              >
                <span className="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-white group-hover:bg-black transition-colors duration-500" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.5)' }}>
                  {client.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Row 2 - Moves Right */}
        <div className="flex w-[300%] justify-end">
          <motion.div 
            animate={{ x: ["-33.333333%", "0%"] }}
            transition={{ ease: "linear", duration: 40, repeat: Infinity }}
            className="flex gap-8"
          >
            {duplicatedClientsRow2Extended.map((client, index) => (
              <div 
                key={`row2-${client.id}-${index}`}
                className="px-12 py-6 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm whitespace-nowrap group hover:bg-accent-500 transition-colors duration-500 hover:scale-105 cursor-pointer"
              >
                <span className="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-white group-hover:text-white transition-colors duration-500" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.5)' }}>
                  {client.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
