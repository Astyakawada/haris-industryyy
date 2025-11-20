import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { Sparkles, Droplet } from 'lucide-react';
import waterBottles from 'figma:asset/45bf32557a855f91331fa4ac1ffb3f47b9159244.png';

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Water droplets positions
  const droplets = [
    { size: 'w-16 h-16', left: '10%', top: '15%', delay: 0 },
    { size: 'w-12 h-12', left: '85%', top: '20%', delay: 0.5 },
    { size: 'w-10 h-10', left: '75%', top: '35%', delay: 1 },
    { size: 'w-14 h-14', left: '15%', top: '70%', delay: 0.8 },
    { size: 'w-8 h-8', left: '90%', top: '60%', delay: 1.2 },
    { size: 'w-12 h-12', left: '5%', top: '45%', delay: 0.3 },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-sky-100 via-sky-200/50 to-white">
      
      {/* Animated water droplets background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {droplets.map((droplet, i) => (
          <motion.div
            key={i}
            className={`absolute ${droplet.size}`}
            style={{ left: droplet.left, top: droplet.top }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
              y: [0, 100]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: droplet.delay,
              ease: "easeInOut"
            }}
          >
            <div className="w-full h-full bg-gradient-to-br from-sky-300/40 to-blue-400/40 rounded-full blur-sm"></div>
          </motion.div>
        ))}
      </div>

      {/* Small floating water bubbles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.8, 0],
              scale: [0, 1, 0],
              y: [0, -50],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeOut"
            }}
          >
            <div 
              className="bg-white/60 rounded-full blur-[1px]"
              style={{
                width: `${Math.random() * 8 + 4}px`,
                height: `${Math.random() * 8 + 4}px`,
              }}
            ></div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Text Content */}
          <div className="text-left space-y-8 order-2 lg:order-1">
            
            {/* Large Water Droplet Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6"
            >
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-sky-300 to-blue-500 rounded-full shadow-2xl relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent rounded-full"></div>
                <Droplet className="w-12 h-12 text-white fill-white" />
                <div className="absolute inset-0 rounded-full shadow-inner"></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/60 backdrop-blur-md rounded-full border border-sky-200 shadow-lg mb-4">
                <Sparkles className="w-4 h-4 text-sky-600" />
                <span className="text-sky-800 text-sm uppercase tracking-wide">Made in Nigeria 🇳🇬</span>
              </div>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-sky-900"
              style={{
                textShadow: '2px 2px 4px rgba(14, 165, 233, 0.1)'
              }}
            >
              Pure Nigerian Water for Every Home
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-lg text-sky-800/90 max-w-xl leading-relaxed"
            >
              Proudly Nigerian - Haris Industries Limited delivers fresh, clean drinking water 
              from our Lagos facility to homes and businesses across Nigeria.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  size="lg" 
                  onClick={scrollToContact}
                  className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white shadow-xl hover:shadow-2xl transition-all"
                >
                  Contact Us Today
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white/60 backdrop-blur-md text-sky-800 border-2 border-sky-300 hover:bg-white/80"
                >
                  View Products
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Side - Water Bottles Image with Water Splash Effect */}
          <div className="relative order-1 lg:order-2">
            
            {/* Water Splash Background Effect */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-full h-full relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1635918834965-74d4062de3c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMHdhdmUlMjBzcGxhc2glMjB0cmFuc3BhcmVudHxlbnwxfHx8fDE3NjA5ODUyNTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Water splash"
                  className="w-full h-full object-contain opacity-30 mix-blend-multiply"
                />
              </div>
            </motion.div>

            {/* Water Bottles */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
              className="relative flex justify-center items-center h-[400px] md:h-[500px] lg:h-[600px] z-10"
            >
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full h-full"
              >
                <img
                  src={waterBottles}
                  alt="Water dispenser bottles"
                  className="w-full h-full object-contain drop-shadow-2xl"
                  style={{ 
                    filter: 'drop-shadow(0 25px 50px rgba(14, 165, 233, 0.3))',
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Decorative water droplets around bottles */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="absolute inset-0 pointer-events-none"
            >
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    left: `${20 + Math.random() * 60}%`,
                    top: `${10 + Math.random() * 80}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 0.7, 0.3],
                  }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                >
                  <div className="w-3 h-3 bg-sky-400/40 rounded-full blur-[2px]"></div>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 border-2 border-sky-600/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-sky-600/70 rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
}