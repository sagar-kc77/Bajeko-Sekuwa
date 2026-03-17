import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=800&auto=format&fit=crop"
                alt="Restaurant Vibe"
                className="rounded-2xl w-full h-64 object-cover mt-8"
                referrerPolicy="no-referrer"
              />
              <img
                src="https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800&auto=format&fit=crop"
                alt="Cooking Sekuwa"
                className="rounded-2xl w-full h-64 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-4 rounded-full shadow-xl">
              <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center text-white text-center font-bold leading-tight">
                Since<br/>1976
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold text-zinc-900">
              The Story of <span className="text-red-600">Bajeko Sekuwa</span>
            </h2>
            <p className="text-lg text-zinc-600 leading-relaxed">
              What started as a small roadside stall near the airport in Kathmandu has grown into Nepal's most beloved restaurant chain. "Baje" (Grandfather) started with a simple philosophy: serve honest, flavorful meat grilled to perfection.
            </p>
            <p className="text-lg text-zinc-600 leading-relaxed">
              Today, we still use his original blend of Himalayan spices. We still insist on the traditional wood-fire grill. And we still believe that good food brings people together.
            </p>
            
            <div className="pt-6 border-t border-zinc-100 flex gap-8">
              <div>
                <div className="text-3xl font-bold text-zinc-900 mb-1">15+</div>
                <div className="text-sm text-zinc-500 font-medium">Outlets in Nepal</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-zinc-900 mb-1">2M+</div>
                <div className="text-sm text-zinc-500 font-medium">Meals Served</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-zinc-900 mb-1">100%</div>
                <div className="text-sm text-zinc-500 font-medium">Authentic Taste</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
