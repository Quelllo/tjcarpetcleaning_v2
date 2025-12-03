import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '(555) 123-4567',
    href: 'tel:+15551234567',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@tjcarpetcleaning.com',
    href: 'mailto:info@tjcarpetcleaning.com',
  },
  {
    icon: MapPin,
    label: 'Service Area',
    value: 'Greater Metro Area & Surrounding Counties',
    href: null,
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Mon-Sat: 8am-6pm, Sun: Closed',
    href: null,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputClasses = "w-full px-4 py-3 rounded-lg border border-navy-200 focus:border-azure-500 focus:ring-2 focus:ring-azure-500/20 outline-none transition-all duration-200 bg-white text-navy-900 placeholder:text-navy-400";

  return (
    <section id="contact" className="section-padding bg-white relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-azure-600 font-semibold text-sm uppercase tracking-wider">Get in Touch</span>
          <h2 className="heading-lg mt-4 mb-6">
            Contact Us
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            Have questions or ready to schedule your cleaning? Reach out and we'll be happy to help.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            {contactInfo.map((item) => (
              <div key={item.label} className="flex items-start gap-4 p-4 rounded-xl hover:bg-navy-50 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-azure-100 flex items-center justify-center flex-shrink-0">
                  <item.icon size={22} className="text-azure-600" />
                </div>
                <div>
                  <div className="text-sm text-navy-500 mb-1">{item.label}</div>
                  {item.href ? (
                    <a href={item.href} className="text-navy-800 font-semibold hover:text-azure-600 transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <div className="text-navy-800 font-semibold">{item.value}</div>
                  )}
                </div>
              </div>
            ))}

            {/* Map Placeholder */}
            <div className="mt-8 rounded-2xl overflow-hidden h-64 bg-gradient-to-br from-navy-100 to-navy-200 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={40} className="text-navy-400 mx-auto mb-2" />
                  <p className="text-navy-500 font-medium">Service Area Map</p>
                  <p className="text-navy-400 text-sm">Greater Metro Region</p>
                </div>
              </div>
              {/* Grid overlay */}
              <div 
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `linear-gradient(to right, #102a43 1px, transparent 1px), linear-gradient(to bottom, #102a43 1px, transparent 1px)`,
                  backgroundSize: '30px 30px',
                }}
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="bg-navy-50 rounded-3xl p-8 md:p-10">
              <h3 className="font-display text-2xl text-navy-900 mb-8">Send Us a Message</h3>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-navy-700 mb-2">
                    Your Name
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
                  <label className="block text-sm font-semibold text-navy-700 mb-2">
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

              <div className="mb-6">
                <label className="block text-sm font-semibold text-navy-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(555) 000-0000"
                  className={inputClasses}
                />
              </div>

              <div className="mb-8">
                <label className="block text-sm font-semibold text-navy-700 mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  rows={5}
                  className={inputClasses + " resize-none"}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="btn-primary disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {submitted ? (
                  <>
                    <CheckCircle2 size={20} className="mr-2" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={20} className="mr-2" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

