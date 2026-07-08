import { motion } from 'framer-motion';
import { 
  Heart, 
  Briefcase, 
  PartyPopper, 
  Lightbulb, 
  Music, 
  Megaphone 
} from 'lucide-react';

const services = [
  { id: 1, title: 'Wedding Events', description: 'Curating magical moments for your special day with elegant decor and seamless coordination.', icon: Heart },
  { id: 2, title: 'Corporate Events', description: 'Professional and impactful events tailored to elevate your brand presence.', icon: Briefcase },
  { id: 3, title: 'Birthday Parties', description: 'Fun, vibrant, and unforgettable birthday celebrations for all ages.', icon: PartyPopper },
  { id: 4, title: 'Stage & Lighting', description: 'State-of-the-art stage setups and dynamic lighting to transform any venue.', icon: Lightbulb },
  { id: 5, title: 'Artist Management', description: 'Bringing top-tier talent and entertainment to make your event spectacular.', icon: Music },
  { id: 6, title: 'Brand Activations', description: 'Creative and engaging activations that connect your brand with the audience.', icon: Megaphone },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-background relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Our Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            We offer a comprehensive suite of event management services tailored to your specific needs.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={service.id}
                variants={itemVariants}
                className="group p-8 glass hover:bg-white/10 transition-all duration-300 border-l-4 border-l-transparent hover:border-l-accent-500 relative overflow-hidden"
              >
                {/* Hover gradient effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                
                <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center mb-6 text-white group-hover:text-accent-500 transition-colors group-hover:scale-110 duration-300">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
