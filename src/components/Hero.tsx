import { motion } from 'motion/react';
import { Dumbbell, Activity, CalendarDays, ClipboardCheck } from 'lucide-react';

export default function Hero() {
  const stats = [
    { icon: <Dumbbell className="w-5 h-5" />, label: 'Personal Coaching' },
    { icon: <CalendarDays className="w-5 h-5" />, label: 'Daily Workouts' },
    { icon: <Activity className="w-5 h-5" />, label: 'Remote Training' },
    { icon: <ClipboardCheck className="w-5 h-5" />, label: 'Fitness Assessments' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2670&auto=format&fit=crop"
          alt="Fitness Gym Background"
          className="w-full h-full object-cover object-center opacity-30 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 via-zinc-950/80 to-zinc-950" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-sm font-medium tracking-wide mb-6">
            Fitness made by hand, fortified by iron.
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-6xl sm:text-7xl md:text-9xl font-display font-bold tracking-tighter text-white mb-8"
        >
          MAN MADE<br />FITNESS
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 mb-20"
        >
          <a
            href="#book"
            className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
          >
            Get fit with us
            <span className="text-xl leading-none">&rarr;</span>
          </a>
          <a
            href="#services"
            className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 text-white rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
          >
            Remote Training
            <span className="text-xl leading-none">&rarr;</span>
          </a>
        </motion.div>

        {/* Feature Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 w-full max-w-4xl border-t border-white/10 pt-10"
        >
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-3 text-zinc-400 hover:text-white transition-colors group">
              <div className="p-3 rounded-full bg-white/5 group-hover:bg-red-600/20 group-hover:text-red-500 transition-colors border border-white/5">
                {stat.icon}
              </div>
              <span className="text-xs md:text-sm font-medium text-center uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
