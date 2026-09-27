import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const ROTATING_WORDS = [
  'Technical Leader',
  'Software Architect',
  'Distributed Systems',
  'Applied AI & Optimization',
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [count, setCount] = useState<number>(0);
  const [wordIndex, setWordIndex] = useState<number>(0);

  useEffect(() => {
    const duration = 2400;
    const startTime = performance.now();

    let animationFrameId: number;

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 2.2);
      const currentCount = Math.floor(easedProgress * 100);

      setCount(currentCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCounter);
      } else {
        setCount(100);
        const timer = setTimeout(() => {
          onComplete();
        }, 350);
        return () => clearTimeout(timer);
      }
    };

    animationFrameId = requestAnimationFrame(updateCounter);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [onComplete]);

  useEffect(() => {
    const wordInterval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 700);

    return () => clearInterval(wordInterval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between p-6 sm:p-10 md:p-14 select-none overflow-hidden cursor-pointer"
      onClick={() => onComplete()}
      title="Click anywhere to skip loading"
    >
      {/* Top Left */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#89AACC] animate-pulse" />
          <span className="text-xs text-muted uppercase tracking-[0.25em] font-medium">
            Ricardo M. Leal · Technical Leader & Software Architect
          </span>
        </div>
        <span className="text-[11px] text-muted/60 tracking-widest hidden sm:block">
          SKIP ↗
        </span>
      </motion.div>

      {/* Center: Rotating Leadership Words */}
      <div className="relative flex items-center justify-center my-auto min-h-[140px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={wordIndex}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display italic text-text-primary text-center tracking-wide"
          >
            {ROTATING_WORDS[wordIndex]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Row */}
      <div className="flex items-end justify-between">
        <div className="space-y-1 text-xs text-muted max-w-sm hidden sm:block font-mono">
          <p className="text-text-primary font-medium">6+ Years Designing Scalable Systems</p>
          <p>Distributed Systems · Cloud-Native · Applied AI</p>
        </div>

        {/* Counter Display */}
        <div className="text-6xl md:text-8xl lg:text-9xl font-display text-text-primary tabular-nums tracking-tighter leading-none ml-auto">
          {String(count).padStart(3, '0')}
        </div>
      </div>

      {/* Bottom Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-stroke/50">
        <div
          className="h-full accent-gradient origin-left transition-transform duration-75 ease-linear"
          style={{
            transform: `scaleX(${count / 100})`,
            boxShadow: '0 0 12px rgba(137, 170, 204, 0.45)',
          }}
        />
      </div>
    </motion.div>
  );
};
