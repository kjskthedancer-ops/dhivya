
import React from 'react';
import { motion } from 'framer-motion';

const ThankYouPage: React.FC = () => {
  const myImageUrl = "https://i.pinimg.com/736x/aa/6b/d9/aa6bd917985b61f35989604a9e74831f.jpg";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 bg-[#fffdf0] text-center py-20 relative overflow-hidden">
      <div className="max-w-3xl w-full flex flex-col items-center z-10">
        
        {/* Creator's Photo with an elegant frame */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, type: "spring", bounce: 0.4 }}
          className="relative group"
        >
          {/* Glowing Aura */}
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ repeat: Infinity, duration: 5 }}
            className="absolute -inset-8 bg-amber-400 rounded-full blur-3xl z-0"
          ></motion.div>

          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-8 border-white shadow-2xl overflow-hidden z-10 bg-amber-50">
            <img 
              src={myImageUrl} 
              alt="Me" 
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
            />
          </div>

          {/* Small floating accents */}
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -top-4 -right-4 text-5xl z-20"
          >
            🌻
          </motion.div>
          <motion.div
            animate={{ y: [0, 15, 0], rotate: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 5, delay: 1 }}
            className="absolute -bottom-4 -left-4 text-5xl z-20"
          >
            ✨
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-12 space-y-6"
        >
          <h2 className="text-5xl md:text-7xl font-romantic text-amber-600 leading-tight">
            Thank you by sheyam sundar
          </h2>
          
          <div className="space-y-4 max-w-xl mx-auto">
            <p className="text-xl md:text-2xl text-amber-700 font-medium italic">
              "Building this for you was the highlight of my week."
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              I hope this little corner of the internet brought a giant smile to your face today. You deserve all the brightness in the world!
            </p>
          </div>

          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.5, type: "spring" }}
            className="pt-8"
          >
            <p className="font-romantic text-3xl text-amber-500 opacity-80">
              Made with ✨ for Dhivya
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Background drifting sparkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: "110%",
              opacity: 0 
            }}
            animate={{ 
              y: "-10%",
              opacity: [0, 0.7, 0],
            }}
            transition={{ 
              duration: 10 + Math.random() * 15, 
              repeat: Infinity, 
              delay: Math.random() * 10 
            }}
            className="absolute text-amber-300/30 text-2xl"
          >
            ✦
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ThankYouPage;
