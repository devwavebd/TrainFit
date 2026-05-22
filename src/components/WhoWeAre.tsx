import { motion } from 'motion/react';

const pillars = [
  {
    num: "01.",
    title: "Commitment",
    desc: "We are dedicated to enhancing your health through expert-led nutrition guidance and effective physical fitness that adapts to your personal needs."
  },
  {
    num: "02.",
    title: "Fitness",
    desc: "Begin your journey with a comprehensive assessment of your physical condition, followed by personalized fitness goal setting that keeps you motivated and on track."
  },
  {
    num: "03.",
    title: "Wellness",
    desc: "We believe in the power of sustainable lifestyle changes. Our programs are designed not just for today, but for a lifetime of wellness."
  },
  {
    num: "04.",
    title: "Safety",
    desc: "Experience the benefits of safe and enjoyable workouts. Our programs are varied and progressive, ensuring you achieve the best results without risk of injury."
  }
];

export default function WhoWeAre() {
  return (
    <section className="py-32 bg-zinc-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-6"
          >
            Welcome to Man Made Fitness
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-zinc-400 font-light"
          >
            Your Path to Personal Excellence
          </motion.p>
        </div>

        {/* Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left: Image & Intro */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900 border border-white/5 relative group">
              <img 
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2670&auto=format&fit=crop" 
                alt="Man Made Fitness Facility"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent"></div>
            </div>
            
            <div>
              <h3 className="text-2xl font-display font-bold text-white mb-4">Who We Are & What We Do:</h3>
              <p className="text-zinc-400 leading-relaxed">
                At Man Made Fitness, we're not just a fitness coach—we're your personal guide to a healthier lifestyle. 
                Located in Midland, Texas, we specialize in personal training, concierge training, nutrition coaching, 
                and remote coaching designed to fit your life.
              </p>
            </div>
          </motion.div>

          {/* Right: Pillars Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
            {pillars.map((pillar, i) => (
              <motion.div 
                key={pillar.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
                className="relative p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-colors"
              >
                <div className="text-5xl font-display font-bold text-white/10 mb-4 tracking-tighter">
                  {pillar.num}
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{pillar.title}</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
