import { motion } from 'motion/react';
import { Activity, Apple, Scale } from 'lucide-react';

const pillars = [
  {
    icon: <Activity className="w-8 h-8" />,
    title: "Move",
    desc: "Elevate your physical health with tailored workouts, diverse group classes, and motivational fitness challenges. Learn techniques to enhance strength and prevent injuries through expert guidance."
  },
  {
    icon: <Apple className="w-8 h-8" />,
    title: "Fuel",
    desc: "Nourish your body with personalized nutrition counseling, practical meal plans, and healthy recipes. Discover the right supplements to complement your diet and support your fitness journey."
  },
  {
    icon: <Scale className="w-8 h-8" />,
    title: "Balance",
    desc: "Achieve mental and emotional well-being with mindfulness practices, stress management strategies, and community support. Embrace recovery techniques that prioritize rest and rejuvenation for a balanced lifestyle."
  }
];

export default function Philosophy() {
  return (
    <section className="py-32 bg-zinc-900 relative">
      
      {/* Mid CTA Strip */}
      <div className="max-w-4xl mx-auto px-6 text-center mb-32">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-display font-bold text-white mb-6"
        >
          The best way to get ahead is to get started.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg text-zinc-400 mb-10"
        >
          Join us at Man Made Fitness and transform your health and fitness journey today.
        </motion.p>
        <motion.a 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          href="#contact"
          className="inline-block px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-full font-semibold transition-colors"
        >
          Free Consultation
        </motion.a>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          {pillars.map((pillar, i) => (
            <motion.div 
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.2 }}
              className="px-6 pt-12 md:pt-0 first:pt-0"
            >
              <div className="w-16 h-16 mx-auto bg-zinc-800 rounded-2xl flex items-center justify-center text-white mb-6 border border-white/5 shadow-xl">
                {pillar.icon}
              </div>
              <h3 className="text-2xl font-bold font-display text-white mb-4">{pillar.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-sm">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
