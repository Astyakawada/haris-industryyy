import { motion, useInView } from 'motion/react';
import { Truck, Clock, Calendar } from 'lucide-react';
import { useRef } from 'react';
import deliveryVan from 'figma:asset/b8be2986cafb086730c276cd5618b05363f900fc.png';
import { Button } from './ui/button';

export function Delivery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const features = [
    {
      icon: Truck,
      title: 'FREE DELIVERY',
      description: 'No delivery charges'
    },
    {
      icon: Calendar,
      title: '7 DAYS A WEEK',
      description: 'Every day service'
    },
    {
      icon: Clock,
      title: '8:00 – 23:00',
      description: 'Flexible hours'
    }
  ];

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-sky-50 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-64 h-64 bg-sky-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Delivery Van Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <img
                src={deliveryVan}
                alt="Delivery van"
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
            </motion.div>
            
            {/* Decorative circle behind van */}
            <div className="absolute inset-0 -z-10 flex items-center justify-center">
              <div className="w-[90%] h-[90%] bg-gradient-to-br from-sky-100 to-blue-100 rounded-full opacity-50"></div>
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-sky-900 mb-4">DELIVERY SERVICE</h2>
              <p className="text-lg text-gray-700 mb-8">
                We will deliver water to your home for 1 hour to anywhere in the city. 
                Just fill the delivery form.
              </p>
            </motion.div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-3 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                    className="relative group"
                  >
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-sky-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                      <div className="flex flex-col items-center text-center space-y-3">
                        <div className="w-14 h-14 bg-gradient-to-br from-sky-400 to-blue-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <h3 className="text-sky-900 mb-1">{feature.title}</h3>
                          <p className="text-sm text-gray-600">{feature.description}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="pt-4"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  size="lg"
                  onClick={scrollToContact}
                  className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white shadow-xl hover:shadow-2xl transition-all"
                >
                  Request Delivery Now
                </Button>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
