import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ConfettiEffect = () => {
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    const colors = ['#FFD700', '#4FC3F7', '#FF6B9D', '#FFA726', '#66BB6A', '#9C27B0'];
    const pieces = [];

    for (let i = 0; i < 150; i++) {
      pieces.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: -20,
        rotation: Math.random() * 360,
        color: colors[Math.floor(Math.random() * colors.length)],
        duration: 2 + Math.random() * 2,
        delay: Math.random() * 0.5,
        size: 8 + Math.random() * 8,
      });
    }

    setConfetti(pieces);
  }, []);

  return (
    <div className="confetti-container">
      <AnimatePresence>
        {confetti.map((piece) => (
          <motion.div
            key={piece.id}
            className="confetti-piece"
            initial={{
              x: piece.x,
              y: piece.y,
              rotate: piece.rotation,
              opacity: 1,
            }}
            animate={{
              y: window.innerHeight + 100,
              rotate: piece.rotation + 360 * 3,
              x: piece.x + (Math.random() - 0.5) * 300,
              opacity: 0.5,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: piece.duration,
              delay: piece.delay,
              ease: 'easeIn',
            }}
            style={{
              backgroundColor: piece.color,
              width: piece.size,
              height: piece.size,
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ConfettiEffect;