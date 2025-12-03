import { motion } from 'framer-motion';
import { Home, Building2, Sofa, Droplets, Sparkles, Shield } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Residential Cleaning',
    description: 'Deep cleaning for homes of all sizes. We treat your carpets with care, removing dirt, allergens, and odors.',
    features: ['Living rooms', 'Bedrooms', 'Hallways', 'Stairs'],
  },
  {
    icon: Building2,
    title: 'Commercial Cleaning',
    description: 'Professional carpet care for offices, retail spaces, and commercial properties. Flexible scheduling available.',
    features: ['Offices', 'Retail stores', 'Hotels', 'Restaurants'],
  },
  {
    icon: Sofa,
    title: 'Upholstery Cleaning',
    description: 'Revitalize your furniture with our gentle yet effective upholstery cleaning service.',
    features: ['Sofas', 'Chairs', 'Ottomans', 'Cushions'],
  },
  {
    icon: Droplets,
    title: 'Stain Removal',
    description: 'Stubborn stains don\'t stand a chance. Our specialized treatments tackle the toughest spots.',
    features: ['Wine stains', 'Pet stains', 'Coffee spills', 'Ink marks'],
  },
  {
    icon: Sparkles,
    title: 'Deep Extraction',
    description: 'Hot water extraction that penetrates deep into carpet fibers for a thorough, lasting clean.',
    features: ['Deep soil removal', 'Allergen extraction', 'Odor elimination', 'Sanitization'],
  },
  {
    icon: Shield,
    title: 'Carpet Protection',
    description: 'Apply protective treatments to guard against future stains and extend your carpet\'s life.',
    features: ['Stain guard', 'UV protection', 'Fiber protection', 'Extended warranty'],
  },
];

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="services" className="section-padding bg-gradient-to-b from-white to-cream-50 relative">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-navy-200 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-azure-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="heading-lg mt-4 mb-6">
            Comprehensive Carpet Care Solutions
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            From routine maintenance to emergency stain removal, we offer a full range of professional carpet cleaning services tailored to your needs.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="group bg-white rounded-2xl p-8 shadow-lg shadow-navy-100/50 border border-navy-100 hover:border-azure-200 hover:shadow-xl hover:shadow-azure-100/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-azure-100 to-azure-200 flex items-center justify-center mb-6 group-hover:from-azure-500 group-hover:to-azure-600 transition-all duration-300">
                <service.icon size={28} className="text-azure-600 group-hover:text-white transition-colors duration-300" />
              </div>
              
              <h3 className="font-display text-xl text-navy-900 mb-3">
                {service.title}
              </h3>
              
              <p className="text-navy-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="text-xs font-medium text-navy-500 bg-navy-50 px-3 py-1 rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a href="#quote" className="btn-primary">
            Get a Free Estimate
          </a>
        </motion.div>
      </div>
    </section>
  );
}

