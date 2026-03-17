import { motion } from 'motion/react';
import { MapPin, Phone, Navigation, Clock } from 'lucide-react';

const branches = [
  {
    id: 1,
    city: 'Kathmandu',
    name: 'Battisputali (Flagship)',
    address: 'Battisputali Road, Kathmandu 44600',
    phone: '+977 1-4470000',
    hours: '11:00 AM - 10:00 PM',
    mapLink: '#',
  },
  {
    id: 2,
    city: 'Kathmandu',
    name: 'Sinamangal',
    address: 'Airport Road, Sinamangal, Kathmandu',
    phone: '+977 1-4480000',
    hours: '10:00 AM - 10:30 PM',
    mapLink: '#',
  },
  {
    id: 3,
    city: 'Kathmandu',
    name: 'Gairidhara',
    address: 'Gairidhara Road, Kathmandu',
    phone: '+977 1-4490000',
    hours: '11:00 AM - 10:00 PM',
    mapLink: '#',
  },
  {
    id: 4,
    city: 'Lalitpur',
    name: 'Jawalakhel',
    address: 'Jawalakhel Chowk, Lalitpur',
    phone: '+977 1-5520000',
    hours: '11:00 AM - 10:00 PM',
    mapLink: '#',
  },
  {
    id: 5,
    city: 'Bhaktapur',
    name: 'Suryabinayak',
    address: 'Araniko Highway, Suryabinayak',
    phone: '+977 1-6610000',
    hours: '11:00 AM - 9:30 PM',
    mapLink: '#',
  },
  {
    id: 6,
    city: 'Pokhara',
    name: 'Lakeside',
    address: 'Lakeside Road, Pokhara 33700',
    phone: '+977 61-460000',
    hours: '12:00 PM - 11:00 PM',
    mapLink: '#',
  },
];

export default function BranchLocator() {
  return (
    <section id="branches" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-zinc-900 mb-4"
            >
              Find Your Nearest <span className="text-red-600">Branch</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-zinc-600"
            >
              With multiple locations across Nepal, authentic sekuwa is never too far away. Visit us today for an unforgettable dining experience.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, opacity: 0 }}
            whileInView={{ opacity: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
             <a href="#" className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors">
               View Map <Navigation className="w-4 h-4" />
             </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {branches.map((branch, index) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 hover:shadow-md transition-shadow hover:border-red-200 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-xs font-bold text-red-600 uppercase tracking-wider mb-1 block">
                    {branch.city}
                  </span>
                  <h3 className="text-xl font-bold text-zinc-900">{branch.name}</h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-red-50 text-red-600 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors">
                  <MapPin className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3 text-zinc-600 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{branch.address}</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-600 text-sm">
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{branch.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-600 text-sm">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>{branch.hours}</span>
                </div>
              </div>

              <a
                href={branch.mapLink}
                className="block w-full text-center py-3 rounded-xl border border-zinc-300 text-zinc-700 font-medium hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all"
              >
                Get Directions
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
