import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { 
  Heart, 
  Briefcase, 
  PartyPopper, 
  Lightbulb, 
  Music, 
  Megaphone,
  ArrowRight
} from 'lucide-react';

const services = [
  { 
    id: 1, 
    title: 'Wedding Events', 
    description: 'Curating magical moments for your special day with elegant decor and seamless coordination.', 
    icon: Heart, 
    color: '#ff2d55',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop'
  },
  { 
    id: 2, 
    title: 'Corporate Events', 
    description: 'Professional and impactful events tailored to elevate your brand presence.', 
    icon: Briefcase, 
    color: '#3b82f6',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2000&auto=format&fit=crop'
  },
  { 
    id: 3, 
    title: 'Birthday Parties', 
    description: 'Fun, vibrant, and unforgettable birthday celebrations for all ages.', 
    icon: PartyPopper, 
    color: '#10b981',
    image: 'https://images.unsplash.com/photo-1530103862676-de8892bf309c?q=80&w=2000&auto=format&fit=crop'
  },
  { 
    id: 4, 
    title: 'Stage & Lighting', 
    description: 'State-of-the-art stage setups and dynamic lighting to transform any venue.', 
    icon: Lightbulb, 
    color: '#f59e0b',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop'
  },
  { 
    id: 5, 
    title: 'Artist Management', 
    description: 'Bringing top-tier talent and entertainment to make your event spectacular.', 
    icon: Music, 
    color: '#8b5cf6',
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=2070&auto=format&fit=crop'
  },
  { 
    id: 6, 
    title: 'Brand Activations', 
    description: 'Creative and engaging activations that connect your brand with the audience.', 
    icon: Megaphone, 
    color: '#ec4899',
    image: 'https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?q=80&w=2000&auto=format&fit=crop'
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState<number | null>(1);

  return (
    <section id="services" className="py-32 bg-background relative border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column - Sticky */}
          <div className="lg:col-span-5 relative">
            <div className="sticky top-32">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-[1px] w-12 bg-accent-500"></div>
                  <span className="text-accent-500 uppercase tracking-widest text-sm font-semibold">Expertise</span>
                </div>
                <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                  What we do best.
                </h2>
                <p className="text-gray-400 text-lg mb-12 max-w-md">
                  We don't just organize events; we engineer unforgettable experiences. Select a service to learn more about our specialized approach.
                </p>

                <div className="hidden lg:block w-full aspect-[4/5] rounded-3xl bg-white/5 border border-white/10 relative overflow-hidden group">
                  {/* Dynamic image based on active service */}
                  <AnimatePresence mode="wait">
                    {services.map((service) => (
                      activeService === service.id && (
                        <motion.div
                          key={service.id}
                          initial={{ opacity: 0, scale: 1.1 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 1.05 }}
                          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-0"
                        >
                          <img 
                            src={service.image} 
                            alt={service.title} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
                          <div 
                            className="absolute inset-0 mix-blend-overlay opacity-50"
                            style={{ backgroundColor: service.color }}
                          />
                          
                          {/* Floating Icon Overlay */}
                          <motion.div 
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            className="absolute bottom-8 left-8 flex items-center gap-4"
                          >
                            <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center">
                              <service.icon size={32} style={{ color: service.color }} strokeWidth={1.5} />
                            </div>
                            <div>
                              <div className="text-white text-sm font-semibold tracking-widest uppercase mb-1">Service</div>
                              <div className="text-white text-xl font-bold">{service.title}</div>
                            </div>
                          </motion.div>
                        </motion.div>
                      )
                    ))}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column - Accordion */}
          <div className="lg:col-span-7 lg:pt-32">
            <div className="flex flex-col gap-4">
              {services.map((service, index) => {
                const isActive = activeService === service.id;
                const Icon = service.icon;
                
                return (
                  <motion.div 
                    key={service.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    onMouseEnter={() => setActiveService(service.id)}
                    className={`group cursor-pointer rounded-2xl transition-all duration-500 overflow-hidden relative ${
                      isActive ? 'bg-white/5 border-l-4 border-l-accent-500 shadow-2xl py-8 px-6' : 'bg-transparent hover:bg-white/5 border-l-4 border-l-transparent py-6 px-6'
                    }`}
                  >
                    <div className="relative z-10 flex items-start gap-6">
                      <div 
                        className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                          isActive ? 'bg-white text-black scale-110 shadow-lg shadow-white/20' : 'bg-white/5 text-white group-hover:bg-white/10'
                        }`}
                      >
                        <Icon size={24} />
                      </div>
                      
                      <div className="flex-1 pt-3">
                        <div className="flex items-center justify-between">
                          <h3 className={`text-2xl md:text-3xl font-bold transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                            {service.title}
                          </h3>
                          <div className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                            isActive ? 'border-white bg-white text-black rotate-90' : 'border-white/10 text-white/30 group-hover:border-white/30 group-hover:text-white'
                          }`}>
                            <ArrowRight size={20} />
                          </div>
                        </div>
                        
                        <AnimatePresence>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0, marginTop: 0 }}
                              animate={{ height: 'auto', opacity: 1, marginTop: 24 }}
                              exit={{ height: 0, opacity: 0, marginTop: 0 }}
                              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="text-gray-300 text-lg leading-relaxed pr-8">
                                {service.description}
                              </p>
                              <button className="mt-8 px-8 py-3 rounded-full border border-white/20 text-sm font-semibold hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2 group/btn">
                                View Case Studies
                                <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                              </button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
