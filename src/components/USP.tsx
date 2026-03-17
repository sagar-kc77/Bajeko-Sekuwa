import { motion } from 'motion/react';
import { Flame, Leaf, Award, Users } from 'lucide-react';

const features = [
  {
    icon: Flame,
    title: 'Authentic Wood Fire',
    description: 'We grill our sekuwa over traditional wood fires, giving it that unmistakable smoky flavor you crave.',
  },
  {
    icon: Leaf,
    title: 'Secret Spices',
    description: 'Our marinade is a closely guarded family secret, blending over 15 native Himalayan herbs and spices.',
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'We source only the freshest, highest-quality meat daily to ensure every bite is tender and juicy.',
  },
  {
    icon: Users,
    title: 'Family Legacy',
    description: 'Serving authentic Nepali taste for decades. We treat every customer like a guest in our own home.',
  },
];

export default function USP() {
  return (
    <section className="py-24 bg-zinc-950 text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Why <span className="text-red-500">Bajeko Sekuwa</span> is Nepal's First Choice
              </h2>
              <p className="text-lg text-zinc-400 leading-relaxed">
                It's not just about grilling meat; it's about preserving a culinary tradition. From our humble beginnings to becoming a national icon, our commitment to authentic taste has never wavered.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col gap-3"
                >
                  <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-red-500">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-100">{feature.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=1000&auto=format&fit=crop"
                alt="Grilling Sekuwa"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 bg-zinc-900/90 backdrop-blur-md border border-zinc-800 p-6 rounded-2xl">
                <div className="text-3xl font-bold text-white mb-1">20+ Years</div>
                <div className="text-zinc-400 text-sm">Of serving authentic Nepali flavors</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
