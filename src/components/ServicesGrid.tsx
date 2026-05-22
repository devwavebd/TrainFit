import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    title: "Shop Supplements",
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Remote Training",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Nutrition Counseling",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2653&auto=format&fit=crop"
  },
  {
    title: "Fitness Assessments",
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2669&auto=format&fit=crop"
  },
  {
    title: "Private Training",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Concierge Training",
    image: "https://images.unsplash.com/photo-1534367507873-d2d7e24c7f31?q=80&w=2670&auto=format&fit=crop"
  }
];

export default function ServicesGrid() {
  return (
    <section id="services" className="py-2 bg-zinc-950">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 p-1">
        {services.map((service, i) => (
          <motion.a
            href={`#${service.title.toLowerCase().replace(' ', '-')}`}
            key={service.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="group relative aspect-[4/3] block overflow-hidden bg-zinc-900"
          >
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent transition-opacity duration-300 group-hover:opacity-75"></div>
            
            <img 
              src={service.image} 
              alt={service.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
            />
            
            <div className="absolute inset-x-0 bottom-0 z-20 p-8 flex items-end justify-between">
              <h3 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight">
                {service.title}
              </h3>
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
