import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setVisible(false);
            setTimeout(onComplete, 700);
          }, 300);
          return 100;
        }
        return Math.min(p + Math.random() * 15 + 5, 100);
      });
    }, 100);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[10000] bg-knvrtly-black flex flex-col items-center justify-center px-6"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center flex flex-col items-center"
          >
            <div className="mb-4 sm:mb-6">
              <img 
                src="/logo.png" 
                alt="Knvrtly Logo" 
                className="h-16 sm:h-20 md:h-24 w-auto object-contain drop-shadow-2xl" 
              />
            </div>
            <p className="text-knvrtly-mid text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] uppercase mb-8 sm:mb-12">
              Digital Ecosystem
            </p>
          </motion.div>

          <div className="w-36 sm:w-48 h-px bg-knvrtly-grey/50 relative overflow-hidden rounded-full">
            <motion.div
              className="absolute left-0 top-0 h-full bg-knvrtly-accent rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>

          <motion.p
            className="mt-3 sm:mt-4 text-knvrtly-mid/40 text-[10px] sm:text-xs font-mono tabular-nums"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {Math.min(Math.round(progress), 100)}%
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
