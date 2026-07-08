import { motion } from 'framer-motion';
import port1 from '../assets/images/portfolio/portfolio-1.jpg';
import port2 from '../assets/images/portfolio/portfolio-2.jpg';
import port3 from '../assets/images/portfolio/portfolio-3.jpg';
import port4 from '../assets/images/portfolio/portfolio-4.jpg';
import port5 from '../assets/images/portfolio/portfolio-5.jpg';
import port6 from '../assets/images/portfolio/portfolio-6.jpg';

const portfolioItems = [
  { id: 1, title: 'Royal Wedding', category: 'Weddings', img: port1, colSpan: 'col-span-1 md:col-span-2', rowSpan: 'row-span-1 md:row-span-2' },
  { id: 2, title: 'Tech Summit 2023', category: 'Corporate', img: port2, colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  { id: 3, title: 'Summer Festival', category: 'Music & Art', img: port3, colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  { id: 4, title: 'Product Launch', category: 'Brand Activation', img: port4, colSpan: 'col-span-1 md:col-span-2', rowSpan: 'row-span-1' },
  { id: 5, title: 'Gala Dinner', category: 'Corporate', img: port5, colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  { id: 6, title: 'Birthday Bash', category: 'Private Parties', img: port6, colSpan: 'col-span-1', rowSpan: 'row-span-1' },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-white mb-4"
            >
              Amazing Events
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 max-w-xl text-lg"
            >
              Take a look at some of the extraordinary experiences we've brought to life.
            </motion.p>
          </div>
          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="#contact" 
            className="uppercase tracking-widest text-sm text-accent-500 font-semibold hover:text-white transition-colors underline underline-offset-8"
          >
            View All Projects
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[300px] gap-4">
          {portfolioItems.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative overflow-hidden group rounded-lg ${item.colSpan} ${item.rowSpan}`}
            >
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-accent-500 font-medium tracking-wider text-sm mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {item.category}
                </span>
                <h3 className="text-2xl font-bold text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
