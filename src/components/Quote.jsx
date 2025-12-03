import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, User, Mail, Phone, MapPin, Home } from 'lucide-react';

export default function Quote() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    serviceType: '',
    propertyType: '',
    carpetArea: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputClasses = "w-full px-4 py-3 rounded-lg border border-navy-200 focus:border-azure-500 focus:ring-2 focus:ring-azure-500/20 outline-none transition-all duration-200 bg-white text-navy-900 placeholder:text-navy-400";
  const labelClasses = "block text-sm font-semibold text-navy-700 mb-2";

  return (
    <section id="quote" className="section-padding bg-gradient-to-br from-azure-50 via-white to-cream-50 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-azure-100 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-navy-100 rounded-full blur-3xl opacity-30 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-azure-600 font-semibold text-sm uppercase tracking-wider">Free Estimate</span>
            <h2 className="heading-lg mt-4 mb-6">
              Get Your Free Quote Today
            </h2>
            <p className="text-body mb-8">
              Fill out the form and we'll get back to you within 24 hours with a detailed, no-obligation quote for your carpet cleaning needs.
            </p>

            <div className="space-y-6">
              {[
                { icon: CheckCircle2, text: 'No hidden fees or surprise charges' },
                { icon: CheckCircle2, text: 'Transparent pricing upfront' },
                { icon: CheckCircle2, text: 'Flexible scheduling options' },
                { icon: CheckCircle2, text: 'Free on-site assessment available' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <item.icon size={22} className="text-azure-500 flex-shrink-0" />
                  <span className="text-navy-700 font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Quick Contact */}
            <div className="mt-10 p-6 bg-white rounded-2xl shadow-lg shadow-navy-100/50 border border-navy-100">
              <h4 className="font-display text-lg text-navy-900 mb-4">Prefer to Call?</h4>
              <a href="tel:+15551234567" className="flex items-center gap-3 text-azure-600 hover:text-azure-700 font-semibold text-xl transition-colors">
                <Phone size={24} />
                (555) 123-4567
              </a>
              <p className="text-navy-500 text-sm mt-2">Available Mon-Sat, 8am-6pm</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-navy-200/30 border border-navy-100">
              <h3 className="font-display text-2xl text-navy-900 mb-8">Request a Quote</h3>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className={labelClasses}>
                    <User size={14} className="inline mr-1" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Smith"
                    className={inputClasses}
                    required
                  />
                </div>
                <div>
                  <label className={labelClasses}>
                    <Mail size={14} className="inline mr-1" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={inputClasses}
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className={labelClasses}>
                    <Phone size={14} className="inline mr-1" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(555) 000-0000"
                    className={inputClasses}
                    required
                  />
                </div>
                <div>
                  <label className={labelClasses}>
                    <MapPin size={14} className="inline mr-1" />
                    Address / Location
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="123 Main St, City"
                    className={inputClasses}
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className={labelClasses}>Service Type</label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className={inputClasses}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="residential">Residential Cleaning</option>
                    <option value="commercial">Commercial Cleaning</option>
                    <option value="upholstery">Upholstery Cleaning</option>
                    <option value="stain">Stain Removal</option>
                    <option value="deep">Deep Extraction</option>
                    <option value="protection">Carpet Protection</option>
                  </select>
                </div>
                <div>
                  <label className={labelClasses}>
                    <Home size={14} className="inline mr-1" />
                    Property Type
                  </label>
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    className={inputClasses}
                    required
                  >
                    <option value="">Select property type</option>
                    <option value="house">House</option>
                    <option value="apartment">Apartment</option>
                    <option value="condo">Condo</option>
                    <option value="office">Office</option>
                    <option value="retail">Retail Space</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label className={labelClasses}>Estimated Carpet Area</label>
                <select
                  name="carpetArea"
                  value={formData.carpetArea}
                  onChange={handleChange}
                  className={inputClasses}
                  required
                >
                  <option value="">Select area size</option>
                  <option value="small">Small (1-3 rooms)</option>
                  <option value="medium">Medium (4-6 rooms)</option>
                  <option value="large">Large (7-10 rooms)</option>
                  <option value="xlarge">Extra Large (10+ rooms)</option>
                  <option value="commercial">Commercial Space</option>
                </select>
              </div>

              <div className="mb-8">
                <label className={labelClasses}>Additional Details (Optional)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about any specific concerns, stains, or requirements..."
                  rows={4}
                  className={inputClasses + " resize-none"}
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="btn-primary w-full disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {submitted ? (
                  <>
                    <CheckCircle2 size={20} className="mr-2" />
                    Quote Requested!
                  </>
                ) : (
                  <>
                    <Send size={20} className="mr-2" />
                    Request Free Quote
                  </>
                )}
              </button>

              <p className="text-navy-500 text-sm text-center mt-4">
                We'll respond within 24 hours. No spam, ever.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

