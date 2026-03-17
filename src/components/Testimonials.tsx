import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Aayush Shrestha',
    role: 'Local Foodie',
    content: 'The best sekuwa in Kathmandu, hands down. The meat is always tender, and the spices are perfectly balanced. The Khaja set is my go-to weekend treat.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?img=11',
  },
  {
    id: 2,
    name: 'Sarah Jenkins',
    role: 'Tourist',
    content: 'A friend recommended Bajeko Sekuwa for authentic Nepali BBQ, and it did not disappoint! The atmosphere is vibrant, and the food is incredibly flavorful.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?img=5',
  },
  {
    id: 3,
    name: 'Ramesh Maharjan',
    role: 'Regular Customer',
    content: 'I have been coming here with my family for over 10 years. The taste has remained consistently amazing. It is a true Nepali brand we can be proud of.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?img=12',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-zinc-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-zinc-900 mb-4"
          >
            Loved by <span className="text-red-600">Thousands</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-zinc-600"
          >
            Don't just take our word for it. Here's what our customers have to say about their Bajeko Sekuwa experience.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-zinc-100" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-400 text-orange-400" />
                ))}
              </div>
              
              <p className="text-zinc-700 mb-8 relative z-10 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-zinc-900">{testimonial.name}</h4>
                  <p className="text-xs text-zinc-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
