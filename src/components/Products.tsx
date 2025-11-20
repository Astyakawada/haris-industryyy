import { ImageWithFallback } from './figma/ImageWithFallback';
import { Droplets, Package, Truck, Phone } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

export function Products() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const products = [
    {
      icon: Droplets,
      title: '50cl (500ml) Sachet',
      price: '₦50 - ₦80',
      description: 'Our most popular product. Pure water in convenient sachets for everyday use.',
      features: ['NAFDAC Approved', 'Hygienic packaging', 'Available in cartons'],
    },
    {
      icon: Package,
      title: '75cl & 1.5L Bottles',
      price: '₦100 - ₦200',
      description: 'Table water bottles for homes and offices. Durable and resealable.',
      features: ['Family size options', 'Easy to carry', 'Quality seal'],
    },
    {
      icon: Truck,
      title: 'Bulk & Dispenser Supply',
      price: 'Wholesale Rates',
      description: 'Large volume supply for businesses, hotels, and events. We deliver!',
      features: ['20L dispenser bottles', 'Free delivery (Lagos)', 'Corporate discount'],
    },
  ];

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-green-50/50 to-white relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-green-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-green-300 rounded-full blur-3xl opacity-20"></div>
      
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent mb-6">
            Our Products & Prices
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg">
            Quality Nigerian water at affordable prices. We supply homes, offices, shops, 
            and events across Lagos and South-West Nigeria.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border border-green-100 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-100 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <product.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-green-900 mb-3">{product.title}</h3>
                <div className="text-2xl bg-gradient-to-r from-green-700 to-green-600 bg-clip-text text-transparent mb-4">
                  {product.price}
                </div>
                <p className="text-gray-600 mb-6">{product.description}</p>
                <ul className="space-y-3">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-center gap-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-green-600 to-green-700 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Product Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="relative h-96 rounded-3xl overflow-hidden shadow-2xl group mb-10"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1658155994330-92ea72d8aac8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMGJvdHRsaW5nJTIwZmFjdG9yeXxlbnwxfHx8fDE3NjA2NDA2OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Water bottling production"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 via-green-900/40 to-transparent flex items-end">
            <div className="p-8">
              <h3 className="text-white mb-2">Our Production Facility - Ikeja, Lagos</h3>
              <p className="text-green-50">
                Modern equipment meeting Nigerian industrial standards
              </p>
            </div>
          </div>
        </motion.div>

        {/* Delivery Info */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          whileHover={{ scale: 1.02 }}
          className="relative overflow-hidden bg-gradient-to-r from-green-600 to-green-700 text-white p-8 rounded-3xl text-center shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <Phone className="w-12 h-12 mx-auto mb-4 text-green-200" />
            <p className="text-xl mb-2">
              <span className="uppercase tracking-wide">Call us for wholesale prices and bulk orders!</span>
            </p>
            <p className="text-green-100">
              Free delivery for orders above ₦10,000 within Lagos Mainland
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
