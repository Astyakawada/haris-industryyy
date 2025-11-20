import { Droplet, Facebook, Twitter, Instagram, Phone, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-900 text-white overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-600 via-white to-green-600"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-700/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-600/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Company Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white p-2.5 rounded-xl shadow-lg">
                <Droplet className="w-7 h-7 text-green-800" />
              </div>
              <div>
                <div className="uppercase tracking-wide">Haris Industries Limited</div>
                <div className="text-sm text-green-200">RC: 1234567 - NAFDAC Certified</div>
              </div>
            </div>
            <p className="text-green-100 mb-6 max-w-md leading-relaxed">
              A proudly Nigerian water manufacturing company serving Lagos and South-West Nigeria 
              since 2010. Quality water at affordable prices for every Nigerian home.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Phone].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/20 transition-all border border-white/10"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="mb-6 uppercase text-sm tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '#home' },
                { name: 'About Us', href: '#about' },
                { name: 'Products & Prices', href: '#products' },
                { name: 'Quality Standards', href: '#quality' },
                { name: 'Contact Us', href: '#contact' },
              ].map((link, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <a href={link.href} className="text-green-100 hover:text-white transition-colors text-sm inline-flex items-center gap-2 group">
                    <span className="w-0 h-0.5 bg-green-400 group-hover:w-3 transition-all"></span>
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="mb-6 uppercase text-sm tracking-wide">Our Services</h4>
            <ul className="space-y-3 text-green-100 text-sm">
              {[
                'Sachet Water',
                'Bottled Water',
                'Bulk/Wholesale Supply',
                'Event Catering',
                'Home Delivery',
                'Distributorship',
              ].map((service, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-2"
                >
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                  {service}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-green-700/50 pt-8 mt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-green-200">
              © {currentYear} Haris Industries Limited. Proudly Nigerian 🇳🇬
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-green-200">
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Plot 45, Oba Akran Ave, Ikeja
              </span>
              <span className="hidden md:inline">•</span>
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                0803 456 7890
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
