import { motion } from 'framer-motion';
import { Award, Clock, Leaf, ThumbsUp, Star, Quote } from 'lucide-react';

const trustPoints = [
  {
    icon: Award,
    title: 'Certified Professionals',
    description: 'Our technicians are IICRC certified with years of hands-on experience.',
  },
  {
    icon: Clock,
    title: 'On-Time Guarantee',
    description: 'We respect your time. If we\'re late, your cleaning is discounted.',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Products',
    description: 'Safe for kids, pets, and the planet. No harsh chemicals ever.',
  },
  {
    icon: ThumbsUp,
    title: '100% Satisfaction',
    description: 'Not happy? We\'ll re-clean for free. That\'s our promise.',
  },
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Homeowner',
    content: 'T.J. Carpet Cleaning transformed our living room carpet. It looks brand new! The team was professional, punctual, and thorough.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Office Manager',
    content: 'We use T.J. for all our commercial spaces. Reliable, efficient, and the results speak for themselves. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Property Manager',
    content: 'After trying several services, T.J. is the only one we trust for our rental properties. Consistent quality every time.',
    rating: 5,
  },
];

export default function Trust() {
  return (
    <section id="trust" className="section-padding bg-white relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-azure-50 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative">
        {/* Trust Points */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-azure-600 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="heading-lg mt-4 mb-6">
            Quality You Can Trust
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            With nearly two decades of experience, T.J. Carpet Cleaning has built a reputation for excellence, reliability, and customer satisfaction.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {trustPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-azure-500 to-azure-600 flex items-center justify-center mb-5 shadow-lg shadow-azure-500/30">
                <point.icon size={28} className="text-white" />
              </div>
              <h3 className="font-display text-lg text-navy-900 mb-2">
                {point.title}
              </h3>
              <p className="text-navy-600 text-sm leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-navy-900 to-navy-950 rounded-3xl p-8 md:p-12 lg:p-16"
        >
          <div className="text-center mb-12">
            <h3 className="heading-md text-white mb-4">
              What Our Customers Say
            </h3>
            <div className="flex items-center justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={24} className="text-yellow-400 fill-yellow-400" />
              ))}
              <span className="text-white ml-3 font-semibold">4.9/5 Average Rating</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
              >
                <Quote size={32} className="text-azure-400 mb-4" />
                <p className="text-navy-200 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-azure-400 to-azure-600 flex items-center justify-center text-white font-semibold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-navy-400 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-16 pt-16 border-t border-navy-100"
        >
          <span className="text-navy-500 font-medium">Trusted & Certified:</span>
          {['IICRC Certified', 'BBB A+ Rated', 'Eco-Safe Approved', 'Licensed & Insured'].map((cert) => (
            <div key={cert} className="flex items-center gap-2 text-navy-600">
              <Award size={18} className="text-azure-500" />
              <span className="font-medium">{cert}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

