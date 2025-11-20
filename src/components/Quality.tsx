import { ImageWithFallback } from './figma/ImageWithFallback';
import { ShieldCheck, Beaker, Droplet, CheckCircle } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

export function Quality() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const qualityPoints = [
    {
      icon: ShieldCheck,
      title: 'NAFDAC Registered',
      description: 'Fully registered with National Agency for Food & Drug Administration (NAFDAC)',
    },
    {
      icon: Beaker,
      title: 'Daily Testing',
      description: 'Every production batch tested for pH, TDS, and microbiological safety',
    },
    {
      icon: Droplet,
      title: 'Borehole Source',
      description: 'Deep borehole water source tested and certified by Lagos State authorities',
    },
    {
      icon: CheckCircle,
      title: 'SON Compliant',
      description: 'Meets Standards Organisation of Nigeria (SON) requirements',
    },
  ];

  const processes = [
    'Sand filtration',
    'Carbon filtration',
    'UV treatment',
    'Ozone disinfection',
    'Quality inspection',
    'Hygienic packaging',
  ];

  return (
    <section id="quality" className="py-24 bg-gradient-to-b from-white to-green-50/30 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-20"></div>
      
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-6 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-full mb-6 text-sm uppercase tracking-wide shadow-lg">
              Certified Quality
            </div>
            <h2 className="bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent mb-6">
              Safe Water You Can Trust
            </h2>
            <p className="text-gray-700 mb-10 text-lg">
              Haris Industries follows strict Nigerian water quality standards. Our production 
              process is monitored daily by trained technicians, and we maintain NAFDAC certification 
              to guarantee the safety of every sachet and bottle.
            </p>
            
            <div className="space-y-6">
              {qualityPoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex gap-4 p-4 rounded-2xl bg-white shadow-md hover:shadow-lg transition-all"
                >
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl flex items-center justify-center shadow-lg">
                      <point.icon className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-green-900 mb-2">{point.title}</h4>
                    <p className="text-sm text-gray-600">{point.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative group"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-green-600 to-green-700 rounded-3xl opacity-20 blur-2xl group-hover:opacity-30 transition-opacity"></div>
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1606214547198-4c20e165ee30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMGRyb3BsZXRzJTIwY2xlYW58ZW58MXx8fHwxNzYwNjM0ODM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Pure water droplets"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>

        {/* Purification Process */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative overflow-hidden bg-gradient-to-br from-green-600 to-green-800 p-10 md:p-14 rounded-3xl shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <h3 className="text-white mb-12 text-center">Our 6-Stage Water Treatment Process</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {processes.map((process, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-600 to-green-700 text-white rounded-xl flex items-center justify-center shadow-lg">
                      {index + 1}
                    </div>
                    <span className="text-gray-800 uppercase text-sm">{process}</span>
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="mt-8 text-center text-green-100"
            >
              All equipment sourced and maintained to Nigerian industrial standards
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
