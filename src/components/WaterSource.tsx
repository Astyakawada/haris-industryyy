import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Droplets, Shield, Sparkles } from 'lucide-react';
import mountainBottles from 'figma:asset/d400e3f47db9507030885067bd06f32949959803.png';

export function WaterSource() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const features = [
    {
      icon: Droplets,
      title: 'Pure & Fresh',
      description: 'Sourced and purified to perfection using advanced filtration technology'
    },
    {
      icon: Shield,
      title: 'Quality Assured',
      description: 'NAFDAC and SON certified with rigorous quality control standards'
    },
    {
      icon: Sparkles,
      title: 'Crystal Clear',
      description: 'Every drop undergoes our 6-stage purification process for ultimate purity'
    }
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-white via-sky-50/50 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-sky-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="relative max-w-4xl mx-auto">
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src={mountainBottles}
                alt="Pure water bottles from mountain source"
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Content Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="bg-gradient-to-r from-sky-800 to-blue-600 bg-clip-text text-transparent mb-6">
              From Nature's Purest Source
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              At Haris Industries Limited, we believe in delivering water as pure as nature intended. 
              Our advanced purification process ensures that every bottle meets the highest standards 
              of quality and taste.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We combine cutting-edge technology with rigorous quality control to bring you refreshing, 
              clean drinking water that you can trust. From our facility to your home, we maintain the 
              integrity and purity of every drop.
            </p>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="relative group"
              >
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-sky-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-sky-400 to-blue-500 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-sky-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
