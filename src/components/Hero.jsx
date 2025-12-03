import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const benefits = [
    'Eco-friendly cleaning solutions',
    'Same-day service available',
    '100% satisfaction guarantee',
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream-50 via-white to-azure-50" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-gradient-to-br from-azure-100/50 to-azure-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-navy-100/40 to-transparent rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, #102a43 1px, transparent 1px), linear-gradient(to bottom, #102a43 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 bg-azure-100 text-azure-700 px-4 py-2 rounded-full mb-8">
              <Sparkles size={16} />
              <span className="text-sm font-semibold">Professional Carpet Care Since 2005</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={itemVariants} className="heading-xl mb-6">
              Transform Your Space with{' '}
              <span className="text-azure-600">Pristine Clean</span>{' '}
              Carpets
            </motion.h1>

            {/* Subtext */}
            <motion.p variants={itemVariants} className="text-body text-xl mb-8">
              T.J. Carpet Cleaning delivers exceptional results for homes and businesses. 
              Experience the difference of truly deep-cleaned carpets that look, feel, and smell brand new.
            </motion.p>

            {/* Benefits */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row flex-wrap gap-4 mb-10">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-2 text-navy-700">
                  <CheckCircle2 size={20} className="text-azure-500 flex-shrink-0" />
                  <span className="font-medium">{benefit}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <a href="#quote" className="btn-primary group">
                Get a Free Quote
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#services" className="btn-secondary">
                View Our Services
              </a>
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex lg:justify-end"
          >
            <div className="relative w-full max-w-md">
              {/* Main Image Placeholder */}
              <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-azure-100 to-azure-200 overflow-hidden shadow-2xl shadow-navy-200/50">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-azure-500/20 flex items-center justify-center">
                      <Sparkles size={40} className="text-azure-600" />
                    </div>
                    <p className="text-azure-700 font-medium">Professional Carpet Cleaning</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Card */}
              <div className="absolute -left-8 bottom-20 bg-white rounded-2xl shadow-xl shadow-navy-200/30 p-5 max-w-[200px]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 size={20} className="text-green-600" />
                  </div>
                  <span className="font-semibold text-navy-800">5,000+</span>
                </div>
                <p className="text-sm text-navy-600">Happy customers served</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
