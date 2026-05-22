import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-4 tracking-tighter"
          >
            JOIN US
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-zinc-400"
          >
            Today is the day!
          </motion.p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-20 max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-zinc-900 border border-white/5 text-center hover:border-white/20 transition-colors"
          >
            <h4 className="text-xs uppercase tracking-widest text-zinc-500 mb-2 font-semibold">Call Us</h4>
            <a href="tel:3256562982" className="text-xl font-display font-bold text-white hover:text-red-500 transition-colors">
              (325) 656-2982
            </a>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-2xl bg-zinc-900 border border-white/5 text-center hover:border-white/20 transition-colors"
          >
            <h4 className="text-xs uppercase tracking-widest text-zinc-500 mb-2 font-semibold">Drop Us A Line</h4>
            <a href="mailto:getfit@manmadefit.com" className="text-xl font-display font-bold text-white hover:text-red-500 transition-colors">
              getfit@manmadefit.com
            </a>
          </motion.div>
        </div>

        {/* Form Section */}
        <div className="max-w-3xl mx-auto" id="book">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">Kickstart Your Fitness Journey Today</h3>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
              The path to wellness begins with a single step. At Man Made Fitness, we believe the best way to get ahead is to dive right in. Let Coach Aimee Hoke and her team train, guide, and support you throughout your fitness journey. Whether you're new to fitness or looking to elevate your routine, we're here to provide the personalized attention and expert advice you need to succeed.
            </p>
          </motion.div>

          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="w-full bg-zinc-900 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 transition-colors" />
              <input type="text" placeholder="Last Name" className="w-full bg-zinc-900 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 transition-colors" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="email" placeholder="Email" className="w-full bg-zinc-900 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 transition-colors" />
              <input type="tel" placeholder="Phone" className="w-full bg-zinc-900 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 transition-colors" />
            </div>
            <textarea 
              rows={4} 
              placeholder="Tell us your fitness goals OR skip this and let us help you set them." 
              className="w-full bg-zinc-900 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 transition-colors resize-y"
            ></textarea>
            
            <button type="submit" className="w-full sm:w-auto px-10 py-4 bg-white text-black font-semibold rounded-xl hover:bg-zinc-200 transition-colors mt-4">
              Submit
            </button>
          </motion.form>
        </div>

      </div>
    </section>
  );
}
