
import React from 'react';
import { motion } from 'framer-motion';

const HeartBlast: React.FC = () => {
  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      {/* The main heart that changes from red to sunflower gold */}
      <motion.div
        initial={{ scale: 1, color: '#f43f5e' }} // start pink/red
        animate={{ 
          scale: [1, 1.2, 5], 
          color: ['#f43f5e', '#f59e0b', '#fbbf24'],
          opacity: [1, 1, 0]
        }}
        transition={{ 
          duration: 1.5,
          times: [0, 0.5, 1],
          ease: "easeInOut"
        }}
        className="text-pink-500 z-10"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
      </motion.div>

      {/* Explosion particles in gold and amber */}
      {[...Array(16)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{ 
            x: Math.cos(i * (360/16) * Math.PI / 180) * 400, 
            y: Math.sin(i * (360/16) * Math.PI / 180) * 400, 
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0.2]
          }}
          transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
          className="absolute w-4 h-4 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.8)]"
        />
      ))}
    </div>
  );
};

export default HeartBlast;
