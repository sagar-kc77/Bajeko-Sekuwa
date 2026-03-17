import { motion } from 'motion/react';
import { MapPin, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[600px] flex items-center justify-center overflow-hidden bg-zinc-950">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2070&auto=format&fit=crop"
          alt="Sizzling BBQ Meat"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 font-medium text-sm mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            नेपालकै मनपर्ने सेकुवा (Nepal's Favorite Sekuwa)
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6"
          >
            Taste the Authentic <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
              Fire of Nepal
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl leading-relaxed"
          >
            Experience the legendary Bajeko Sekuwa. Perfectly grilled over an open fire, deeply marinated in our secret spices, and loved by thousands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#branches"
              className="group flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-[0_0_20px_rgba(220,38,38,0.4)] active:scale-95"
            >
              <MapPin className="w-5 h-5" />
              <span>Find Nearest Branch</span>
            </a>
            <a
              href="#menu"
              className="group flex items-center justify-center gap-2 bg-zinc-800/50 hover:bg-zinc-800 text-white border border-zinc-700 hover:border-zinc-600 px-8 py-4 rounded-full font-semibold text-lg transition-all backdrop-blur-sm active:scale-95"
            >
              <span>View Menu</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/100?img=${i + 10}`}
                  alt="Customer"
                  className="w-10 h-10 rounded-full border-2 border-zinc-950 object-cover"
                />
              ))}
            </div>
            <div className="text-sm text-zinc-400">
              <span className="text-white font-bold">10,000+</span> happy customers this month
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
