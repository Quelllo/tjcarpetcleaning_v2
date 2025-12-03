import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const footerLinks = {
  services: [
    { name: 'Residential Cleaning', href: '#services' },
    { name: 'Commercial Cleaning', href: '#services' },
    { name: 'Upholstery Cleaning', href: '#services' },
    { name: 'Stain Removal', href: '#services' },
    { name: 'Carpet Protection', href: '#services' },
  ],
  company: [
    { name: 'About Us', href: '#trust' },
    { name: 'Our Process', href: '#results' },
    { name: 'Testimonials', href: '#trust' },
    { name: 'Service Areas', href: '#contact' },
    { name: 'Careers', href: '#' },
  ],
  support: [
    { name: 'Get a Quote', href: '#quote' },
    { name: 'Contact Us', href: '#contact' },
    { name: 'FAQs', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-azure-500 to-azure-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">TJ</span>
              </div>
              <span className="font-display text-xl">
                T.J. Carpet Cleaning
              </span>
            </div>
            
            <p className="text-navy-300 mb-6 max-w-sm leading-relaxed">
              Professional carpet cleaning services for homes and businesses. 
              Trusted by thousands of customers since 2005.
            </p>

            <div className="space-y-3">
              <a href="tel:+15551234567" className="flex items-center gap-3 text-navy-300 hover:text-azure-400 transition-colors">
                <Phone size={18} />
                (555) 123-4567
              </a>
              <a href="mailto:info@tjcarpetcleaning.com" className="flex items-center gap-3 text-navy-300 hover:text-azure-400 transition-colors">
                <Mail size={18} />
                info@tjcarpetcleaning.com
              </a>
              <div className="flex items-center gap-3 text-navy-300">
                <MapPin size={18} />
                Greater Metro Area
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-8">
              {[Facebook, Instagram, Twitter].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-navy-800 hover:bg-azure-600 flex items-center justify-center transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-navy-400 hover:text-azure-400 transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-navy-400 hover:text-azure-400 transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-navy-400 hover:text-azure-400 transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-navy-500 text-sm">
              © {new Date().getFullYear()} T.J. Carpet Cleaning. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-navy-500 hover:text-azure-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-navy-500 hover:text-azure-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-navy-500 hover:text-azure-400 transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

