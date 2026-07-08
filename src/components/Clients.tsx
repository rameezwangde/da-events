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

export default function Clients() {
  return (
    <section id="clients" className="py-24 bg-black border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 text-center">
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
          className="text-3xl md:text-4xl font-bold text-white mb-16"
        >
          Brands that believe in us
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {clients.map((client, index) => (
            <motion.div 
              key={client.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="aspect-[3/2] glass flex items-center justify-center p-6 group hover:bg-white transition-colors duration-300"
            >
              <span className="text-xl font-bold text-gray-500 group-hover:text-black transition-colors duration-300">
                {client.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
