import { useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { useStore } from '@/store/useStore';

export default function MagneticCursor() {
  const cursorVariant = useStore((s) => s.cursorVariant);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [cursorX, cursorY]);

  const sizes: Record<string, number> = {
    default: 14,
    text: 72,
    link: 44,
    play: 72,
    drag: 56,
    hidden: 0,
  };

// Find the colors object inside MagneticCursor and replace it:
  const colors: Record<string, string> = {
    default: '#e81cff', // Magenta
    text: '#f5f5f5',
    link: '#00e5ff',    // Cyan
    play: '#e81cff',
    drag: '#0066ff',    // Blue
    hidden: 'transparent',
  };

  const labels: Record<string, string> = {
    play: '▶',
    drag: '⟷',
  };

  const size = sizes[cursorVariant] || sizes.default;
  const color = colors[cursorVariant] || colors.default;
  const isBlend = cursorVariant === 'text';

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none flex items-center justify-center"
        style={{
          x,
          y,
          translateX: '-50%',
          translateY: '-50%',
          zIndex: 99999,
          mixBlendMode: isBlend ? 'difference' : 'normal',
        }}
        animate={{
          width: size,
          height: size,
          backgroundColor: color,
        }}
        transition={{ type: 'spring', damping: 22, stiffness: 300 }}
      >
        {labels[cursorVariant] && (
          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="text-knvrtly-black text-[10px] font-bold select-none"
          >
            {labels[cursorVariant]}
          </motion.span>
        )}
      </motion.div>
      {/* Precise dot */}
      <motion.div
        className="fixed top-0 left-0 w-1 h-1 rounded-full bg-knvrtly-accent pointer-events-none"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          zIndex: 99999,
        }}
        animate={{
          opacity: cursorVariant === 'hidden' ? 0 : 1,
        }}
      />
    </>
  );
}
