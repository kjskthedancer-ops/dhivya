
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroPageProps {
  onNext: () => void;
}

const IntroPage: React.FC<IntroPageProps> = ({ onNext }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 text-center bg-[#fffdf0] py-20">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-full max-w-md"
      >
        <motion.h2 
          animate={{ opacity: isOpen ? 0 : 1 }}
          className="text-2xl font-semibold text-amber-700 mb-12 font-romantic"
        >
          A little message for you...
        </motion.h2>

        {/* Envelope Container */}
        <div 
          className="relative w-full h-64 cursor-pointer group"
          onClick={() => setIsOpen(true)}
        >
          {/* Main Envelope Body - Back */}
          <div className="absolute inset-0 bg-amber-200 rounded-lg shadow-xl z-10 overflow-hidden">
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-amber-300 opacity-30 rounded-t-full"></div>
          </div>

          {/* Letter inside */}
          <motion.div
            initial={{ y: 0, scale: 0.95 }}
            animate={{ 
              y: isOpen ? -260 : 0, 
              scale: isOpen ? 1.05 : 0.95,
              zIndex: isOpen ? 30 : 0 
            }}
            transition={{ 
              delay: isOpen ? 0.3 : 0, 
              duration: 1, 
              type: "spring", 
              stiffness: 70 
            }}
            className="absolute inset-x-4 top-4 bg-white p-6 rounded shadow-2xl z-0 min-h-[320px] flex flex-col justify-between border border-amber-50"
          >
            <div className="space-y-4">
               <div className="w-12 h-1 bg-amber-100 rounded-full mx-auto mb-4"></div>
               <p className="text-gray-700 text-sm md:text-base leading-relaxed text-left font-medium italic">
                "I wanted to show you a bit of my creative side, but mostly, I built this because I remembered you liked a similar idea on Instagram. I thought it was something you’d truly enjoy, so I wanted to make a version just for you. Hope it makes your day a little brighter!"
              </p>
            </div>
            
            <div className="border-t border-amber-50 pt-4 text-right">
              <p className="text-amber-600 font-romantic text-2xl">
                - sheyam sundar
              </p>
            </div>
          </motion.div>

          {/* Envelope Flap */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={{ rotateX: isOpen ? 180 : 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            style={{ transformOrigin: "top", perspective: "1000px" }}
            className="absolute inset-x-0 top-0 h-32 bg-amber-400 rounded-t-lg shadow-inner z-20 flex items-center justify-center"
          >
             {!isOpen && (
               <div className="w-10 h-10 bg-amber-500 rounded-full border-4 border-amber-200 flex items-center justify-center shadow-lg">
                 <div className="text-white text-lg">🌻</div>
               </div>
             )}
          </motion.div>

          {/* Instructions */}
          <AnimatePresence>
            {!isOpen && (
              <motion.div 
                exit={{ opacity: 0 }}
                className="absolute -bottom-12 inset-x-0 text-amber-400 font-bold tracking-wide animate-bounce"
              >
                CLICK TO OPEN ✉️
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Continue Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: isOpen ? 1 : 0, 
            y: isOpen ? 0 : 20 
          }}
          transition={{ delay: 1.5 }}
          className="mt-32"
        >
          <button
            onClick={onNext}
            className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 px-12 rounded-full shadow-xl transition-all hover:scale-110 active:scale-95 ring-4 ring-amber-100"
          >
            See the Surprise ✨
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default IntroPage;
