import React from 'react';
import { motion } from 'framer-motion';

const Scene3D = () => {
  return (
    <div className="canvas-container">
      <div className="css-3d-scene">
        {/* Rotating 3D Ring */}
        <motion.div
          className="ring-3d"
          animate={{
            rotateY: [0, 360],
            rotateX: [-10, 10, -10],
          }}
          transition={{
            rotateY: { duration: 8, repeat: Infinity, ease: 'linear' },
            rotateX: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <div className="ring-front"></div>
          <div className="ring-back"></div>
        </motion.div>

        {/* Floating particles */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="particle-3d"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Glowing orbs */}
        <motion.div
          className="glow-orb orb-1"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="glow-orb orb-2"
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 1.5, 1],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
      </div>
    </div>
  );
};

export default Scene3D;