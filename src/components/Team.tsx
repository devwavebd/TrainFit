import { motion } from 'motion/react';

export default function Team() {
  return (
    <section id="team" className="py-32 bg-zinc-900 border-y border-white/5 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-[600px] h-[600px] bg-red-900/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-4"
          >
            Coach Aimee
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-zinc-400"
          >
            Dedicated Health and Wellness Coach
          </motion.p>
        </div>

        <div className="bg-zinc-950 rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 md:grid-cols-2">
            
            {/* Image Side */}
            <div className="lg:col-span-2 md:col-span-1 relative h-96 md:h-auto">
              <img 
                src="https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=2574&auto=format&fit=crop" 
                alt="Aimee Hoke"
                className="absolute inset-0 w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-zinc-950 to-transparent md:w-1/2"></div>
            </div>

            {/* Content Side */}
            <div className="lg:col-span-3 md:col-span-1 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="mb-8">
                  <h3 className="text-3xl font-bold font-display text-white mb-2">Aimee Hoke</h3>
                  <p className="text-red-500 font-medium tracking-wide text-sm uppercase mb-4">Founder. Trainer.</p>
                  <div className="text-zinc-500 text-sm space-y-1 font-mono">
                    <p>E: aimee@manmadefit.com</p>
                    <p>T: (325) 656-2982</p>
                  </div>
                </div>

                <div className="space-y-6 text-zinc-300 leading-relaxed text-sm md:text-base">
                  <p>
                    Originally from San Antonio, Texas, Aimee Hoke has made West Texas her home for over a decade. With a background in elite competitive sports, Aimee's passion for fitness and wellness has deep roots. She pursued Exercise and Nutrition Science at The University of Alabama, equipping her with the knowledge to significantly impact human health and wellness.
                  </p>
                  <p>
                    As the founder of Man Made Fitness, Aimee has dedicated her career to not just enhancing physical fitness but also fostering sustainable lifestyle changes that enhance overall wellness. She excels in educating, motivating, and guiding her clients through personalized fitness programs designed to meet their unique needs.
                  </p>
                </div>
              </motion.div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
