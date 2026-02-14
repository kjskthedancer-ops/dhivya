
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface FlowerPageProps {
  onNext?: () => void;
}

const FlowerPage: React.FC<FlowerPageProps> = ({ onNext }) => {
  const [bouquetLoaded, setBouquetLoaded] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  // The Pinterest URL requested for the "Always Glowing" box
  const dhivyaImageUrl = "https://i.pinimg.com/736x/4a/50/7f/4a507fea72c454486c40d22226c4413f.jpg"; 
  const realBouquetUrl = "https://www.dpsainiflorist.com/wp-content/uploads/2024/05/DP900544.jpg";

  return (
    <div className="flex flex-col items-center py-12 px-4 max-w-7xl mx-auto space-y-16 min-h-screen bg-[#fffdf0]">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="text-center"
      >
        <h2 className="text-6xl md:text-8xl font-romantic text-amber-600 mb-4 leading-tight">
          Simply Radiant
        </h2>
        <div className="flex items-center justify-center gap-2">
          <span className="h-px w-12 bg-amber-200"></span>
          <p className="text-amber-500 text-2xl font-medium tracking-wide">A surprise for you, Dhivya ✨</p>
          <span className="h-px w-12 bg-amber-200"></span>
        </div>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center justify-center w-full mt-4">
        
        {/* Left Box: Personalized Photo */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="flex flex-col items-center w-full max-w-[360px]"
        >
          <div className="relative group w-full mx-auto">
            {/* The "Always Glowing" Radiant Background Pulse */}
            <motion.div 
              animate={{ 
                scale: [1, 1.05, 1],
                opacity: [0.3, 0.6, 0.3],
                boxShadow: [
                  "0 0 20px rgba(245,158,11,0.2)",
                  "0 0 50px rgba(245,158,11,0.5)",
                  "0 0 20px rgba(245,158,11,0.2)"
                ]
              }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -inset-6 bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 rounded-[2.5rem] blur-2xl z-0"
            ></motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.05, boxShadow: "0 35px 60px -15px rgba(0, 0, 0, 0.3)" }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative overflow-hidden rounded-2xl shadow-2xl border-[12px] border-white bg-amber-50 aspect-[3/4] flex items-center justify-center z-10 cursor-default"
            >
              {!imgLoaded && (
                <div className="absolute inset-0 bg-gradient-to-r from-amber-50 via-amber-100 to-amber-50 animate-pulse"></div>
              )}
              
              <img 
                src={dhivyaImageUrl} 
                alt="Always Glowing" 
                className={`w-full h-full object-cover transform transition-all duration-1000 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgLoaded(true)}
              />
            </motion.div>

            <motion.div 
              animate={{ y: [0, -10, 0], rotate: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 text-7xl drop-shadow-2xl select-none z-30"
            >
              🌻
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-14"
          >
            <p className="font-romantic text-5xl text-amber-600 italic text-center drop-shadow-md">
              "Always Glowing ✨"
            </p>
          </motion.div>
        </motion.div>

        {/* Right Box: Bouquet Visualization */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="flex flex-col items-center w-full max-w-[360px]"
        >
          <div className="relative w-full mx-auto group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.1),transparent_70%)] -z-10"></div>
            
            <motion.div
              whileHover={{ scale: 1.05, boxShadow: "0 35px 60px -15px rgba(0, 0, 0, 0.3)" }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative overflow-hidden rounded-2xl shadow-2xl border-[12px] border-white bg-white aspect-[3/4] flex items-center justify-center z-10 cursor-default"
            >
              <img 
                src={realBouquetUrl} 
                alt="Flower Bouquet" 
                className={`w-full h-full object-cover transition-opacity duration-700 ${bouquetLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setBouquetLoaded(true)}
              />
              {!bouquetLoaded && (
                <div className="absolute inset-0 flex items-center justify-center text-amber-200 animate-pulse bg-amber-50">
                  Preparing your flowers...
                </div>
              )}

              {/* Sparkles Overlay */}
              <div className="absolute inset-0 z-20 pointer-events-none">
                {[...Array(15)].map((_, i) => (
                  <motion.div
                    key={`sparkle-${i}`}
                    animate={{ 
                      opacity: [0, 0.8, 0],
                      y: [0, -200],
                      scale: [0, 1, 0]
                    }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 3 + Math.random() * 2, 
                      delay: i * 0.4 
                    }}
                    className="absolute w-1.5 h-1.5 bg-amber-300 rounded-full"
                    style={{
                      bottom: '20%',
                      left: `${10 + Math.random() * 80}%`,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-14"
          >
            <p className="font-romantic text-5xl text-amber-600 italic text-center drop-shadow-md">
              "Virtual Flowers 💐"
            </p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="py-16 flex flex-col items-center space-y-8 w-full"
      >
        <p className="text-amber-600 font-bold italic text-3xl animate-pulse text-center max-w-2xl leading-relaxed px-4">
          "Like a sunflower, you always find the light and you don’t just find it, you are the light. ✨💝"
        </p>

        {onNext && (
          <motion.button
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="mt-8 px-10 py-4 bg-amber-500 text-white font-bold rounded-full shadow-xl hover:bg-amber-600 transition-all flex items-center gap-2"
          >
            Final Note <span className="text-xl">✨</span>
          </motion.button>
        )}
      </motion.div>
    </div>
  );
};

export default FlowerPage;
