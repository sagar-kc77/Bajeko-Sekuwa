import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const menuItems = [
  {
    id: 1,
    name: 'Mutton Sekuwa',
    description: 'Tender mutton pieces marinated in our signature secret spices and grilled to perfection over a wood fire.',
    price: 'Rs. 850',
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=1000&auto=format&fit=crop',
    popular: true,
  },
  {
    id: 2,
    name: 'Chicken Sekuwa',
    description: 'Juicy chicken chunks infused with traditional Nepali herbs, roasted slowly for a smoky flavor.',
    price: 'Rs. 600',
    image: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=1000&auto=format&fit=crop',
    popular: false,
  },
  {
    id: 3,
    name: 'Bajeko Khaja Set',
    description: 'The ultimate platter: Chiura (beaten rice), choice of Sekuwa, Aloo Sadeko, Bhatmas, and spicy Achar.',
    price: 'Rs. 950',
    image: 'https://images.unsplash.com/photo-1625398407796-a29b22837bf3?q=80&w=1000&auto=format&fit=crop',
    popular: true,
  },
  {
    id: 4,
    name: 'Pork Sekuwa',
    description: 'Succulent pork belly cuts, marinated overnight and grilled until crispy on the outside, melting inside.',
    price: 'Rs. 700',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000&auto=format&fit=crop',
    popular: false,
  },
];

export default function FeaturedMenu() {
  return (
    <section id="menu" className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-zinc-900 mb-4"
          >
            Signature <span className="text-red-600">Delicacies</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-zinc-600"
          >
            Crafted with passion, marinated with history. Discover the dishes that made us a household name across Nepal.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-zinc-100"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {item.popular && (
                  <div className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-lg">
                    Most Loved
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-zinc-900">{item.name}</h3>
                </div>
                <p className="text-zinc-600 text-sm mb-4 line-clamp-3">
                  {item.description}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-lg font-bold text-red-600">{item.price}</span>
                  <button className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-900 group-hover:bg-red-600 group-hover:text-white transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white px-8 py-4 rounded-full font-semibold transition-colors"
          >
            <span>Explore Full Menu</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
