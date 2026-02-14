
import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import IntroPage from './components/IntroPage';
import LandingPage from './components/LandingPage';
import HeartBlast from './components/HeartBlast';
import FlowerPage from './components/FlowerPage';
import ThankYouPage from './components/ThankYouPage';

enum PageState {
  INTRO = 'INTRO',
  LANDING = 'LANDING',
  BLASTING = 'BLASTING',
  FLOWERS = 'FLOWERS',
  THANK_YOU = 'THANK_YOU'
}

const App: React.FC = () => {
  const [page, setPage] = useState<PageState>(PageState.INTRO);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Aesthetic romantic background track (Acoustic/Soft)
  const audioUrl = "https://cdn.pixabay.com/audio/2022/05/27/audio_1808f3030e.mp3";

  useEffect(() => {
    audioRef.current = new Audio(audioUrl);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.error("Audio play blocked", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const startMusic = () => {
    if (audioRef.current && !isPlaying) {
      audioRef.current.play().catch(err => console.error("Audio play blocked", err));
      setIsPlaying(true);
    }
  };

  const handleStart = () => {
    startMusic();
    setPage(PageState.LANDING);
  };

  const handleYes = () => {
    startMusic();
    setPage(PageState.BLASTING);
    setTimeout(() => {
      setPage(PageState.FLOWERS);
    }, 2000);
  };

  const handleFinish = () => {
    setPage(PageState.THANK_YOU);
  };

  return (
    <div className="min-h-screen bg-[#fffdf0] overflow-hidden relative font-inter">
      {/* Background Music Toggle */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-[100] w-14 h-14 bg-white/80 backdrop-blur-md rounded-full shadow-2xl border border-amber-100 flex items-center justify-center text-2xl group"
      >
        <motion.div
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={{ repeat: isPlaying ? Infinity : 0, duration: 10, ease: "linear" }}
          className="text-amber-500"
        >
          {isPlaying ? '🌻' : '🎵'}
        </motion.div>
        {isPlaying && (
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 rounded-full bg-amber-200 -z-10"
          />
        )}
      </motion.button>

      <AnimatePresence mode="wait">
        {page === PageState.INTRO && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full h-screen"
          >
            <IntroPage onNext={handleStart} />
          </motion.div>
        )}

        {page === PageState.LANDING && (
          <motion.div
            key="landing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="w-full h-screen"
          >
            <LandingPage onYes={handleYes} />
          </motion.div>
        )}

        {page === PageState.BLASTING && (
          <motion.div
            key="blasting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-screen flex items-center justify-center bg-white"
          >
            <HeartBlast />
          </motion.div>
        )}

        {page === PageState.FLOWERS && (
          <motion.div
            key="flowers"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full min-h-screen"
          >
            <FlowerPage onNext={handleFinish} />
          </motion.div>
        )}

        {page === PageState.THANK_YOU && (
          <motion.div
            key="thank-you"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full h-screen"
          >
            <ThankYouPage />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
