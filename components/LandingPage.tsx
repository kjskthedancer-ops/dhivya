
import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';

interface LandingPageProps {
  onYes: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onYes }) => {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const moveButton = useCallback(() => {
    const randomX = (Math.random() - 0.5) * 400;
    const randomY = (Math.random() - 0.5) * 400;
    setNoPosition({ x: randomX, y: randomY });
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full px-4 text-center">
      {/* Photo removed as requested */}
      
      <motion.h1 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-4xl md:text-6xl font-romantic text-orange-600 mb-12 drop-shadow-sm"
      >
        Hey Dhivya, want to see something cool?
      </motion.h1>

      <div className="flex gap-8 items-center relative h-32 w-full max-w-md justify-center">
        <button
          onClick={onYes}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-12 rounded-full text-2xl transition-all shadow-lg hover:scale-110 active:scale-95 z-10"
        >
          Yes
        </button>

        <motion.button
          animate={{ x: noPosition.x, y: noPosition.y }}
          onMouseEnter={moveButton}
          onClick={moveButton}
          transition={{ type: 'spring', damping: 15, stiffness: 150 }}
          className="bg-gray-200 text-gray-600 font-bold py-4 px-12 rounded-full text-2xl shadow-md border border-gray-300 absolute"
          style={{ marginLeft: '120px' }}
        >
          No
        </motion.button>
      </div>
    </div>
  );
};

export default LandingPage;
