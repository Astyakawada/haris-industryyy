import { Factory, Award, Users, Package } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import deliveryPerson from 'figma:asset/d9bd5fe964cc81f6a9f6c62810b65af17d6cb27b.png';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { icon: Factory, label: 'Years in Operation', value: '13+' },
    { icon: Award, label: 'NAFDAC Certified', value: '✓' },
    { icon: Users, label: 'Nigerian Customers', value: '80K+' },
    { icon: Package, label: 'Daily Production (Litres)', value: '150K+' },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-sky-50/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-100 rounded-full blur-3xl opacity-30 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30 -z-10"></div>
      
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Leader in Industry Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          
          {/* Left Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <img
                src={deliveryPerson}
                alt="Delivery person with water bottles"
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
            </motion.div>
            
            {/* Decorative background */}
            <div className="absolute inset-0 -z-10 flex items-center justify-center">
              <div className="w-[85%] h-[85%] bg-gradient-to-br from-sky-100 to-blue-100 rounded-full opacity-40"></div>
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="inline-block px-6 py-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-full text-sm uppercase tracking-wide shadow-lg">
              Leader in Industry
            </div>
            <h2 className="bg-gradient-to-r from-sky-800 to-blue-600 bg-clip-text text-transparent">
              About us
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              Our refreshing purified bottled water can now be delivered directly to your door 
              with our water delivery service.
            </p>
            <p className="text-gray-700 leading-relaxed">
              A 100% Nigerian-owned company based in Lagos, we manufacture and distribute quality 
              table water across Nigeria. Our industrial facility in Ikeja serves Lagos, Ogun, Oyo, 
              and neighboring states with fresh, affordable drinking water.
            </p>
          </motion.div>

        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-sky-100"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="bg-gradient-to-r from-sky-800 to-blue-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
            className="relative group overflow-hidden bg-gradient-to-br from-sky-600 to-blue-700 p-10 rounded-3xl text-white shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
            <h3 className="mb-6 relative z-10">Our Mission</h3>
            <p className="relative z-10 text-sky-50">
              To provide every Nigerian household and business with access to clean, affordable, 
              and safe drinking water. We are committed to supporting local employment and 
              contributing to Nigeria's industrial growth.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            whileHover={{ scale: 1.02 }}
            className="relative group overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 p-10 rounded-3xl text-white shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-sky-500/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
            <h3 className="mb-6 relative z-10">Our Vision</h3>
            <p className="relative z-10 text-gray-200">
              To become Nigeria's most trusted water brand, expanding our reach to all 36 states 
              while maintaining our commitment to quality, affordability, and excellent customer service.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}