import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Palette } from 'lucide-react';

const VirtualSparklers = () => {
  const [isActive, setIsActive] = useState(false);
  const [particles, setParticles] = useState([]);
  const [currentColor, setCurrentColor] = useState('#FFD700');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const canvasRef = useRef(null);
  const particleIdRef = useRef(0);

  const colors = [
    { name: 'Gold', value: '#FFD700' },
    { name: 'Silver', value: '#C0C0C0' },
    { name: 'Red', value: '#FF4444' },
    { name: 'Blue', value: '#4FC3F7' },
    { name: 'Green', value: '#66BB6A' },
    { name: 'Purple', value: '#AB47BC' },
    { name: 'Pink', value: '#FF6B9D' },
    { name: 'Orange', value: '#FFA726' },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        ctx.save();
        ctx.globalAlpha = particle.alpha;
        ctx.fillStyle = particle.color;
        ctx.shadowBlur = 20;
        ctx.shadowColor = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, [particles]);

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles((prev) => {
        const now = Date.now();
        return prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.2,
            alpha: Math.max(0, p.alpha - 0.02),
          }))
          .filter((p) => p.alpha > 0 && now - p.createdAt < 2000);
      });
    }, 16);

    return () => clearInterval(interval);
  }, []);

  const createSparklerParticles = (x, y) => {
    const newParticles = [];
    const particleCount = 8;

    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.5;
      const speed = 2 + Math.random() * 3;
      const size = 2 + Math.random() * 3;

      newParticles.push({
        id: particleIdRef.current++,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        size,
        alpha: 1,
        color: currentColor,
        createdAt: Date.now(),
      });
    }

    // Add some trailing sparkles
    for (let i = 0; i < 3; i++) {
      newParticles.push({
        id: particleIdRef.current++,
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 2,
        vy: -1 - Math.random() * 2,
        size: 1 + Math.random() * 2,
        alpha: 0.8,
        color: currentColor,
        createdAt: Date.now(),
      });
    }

    setParticles((prev) => [...prev, ...newParticles]);
  };

  const handleMouseMove = (e) => {
    if (isActive) {
      createSparklerParticles(e.clientX, e.clientY);
    }
  };

  const handleMouseDown = (e) => {
    setIsActive(true);
    createSparklerParticles(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    setIsActive(false);
  };

  const handleTouchStart = (e) => {
    e.preventDefault();
    setIsActive(true);
    const touch = e.touches[0];
    createSparklerParticles(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e) => {
    e.preventDefault();
    if (isActive) {
      const touch = e.touches[0];
      createSparklerParticles(touch.clientX, touch.clientY);
    }
  };

  const handleTouchEnd = (e) => {
    e.preventDefault();
    setIsActive(false);
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        className="sparkler-canvas"
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ cursor: isActive ? 'none' : 'crosshair' }}
      />

      {/* Sparkler Controls */}
      <motion.div
        className="sparkler-controls"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5 }}
      >
        <motion.button
          className="sparkler-toggle"
          onClick={() => setShowColorPicker(!showColorPicker)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          style={{ backgroundColor: currentColor }}
        >
          <Palette size={20} color="white" />
        </motion.button>

        <AnimatePresence>
          {showColorPicker && (
            <motion.div
              className="color-picker"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
            >
              <div className="color-picker-title">
                <Sparkles size={16} />
                <span>Choose Sparkler Color</span>
              </div>
              <div className="color-grid">
                {colors.map((color) => (
                  <motion.button
                    key={color.value}
                    className={`color-option ${currentColor === color.value ? 'active' : ''}`}
                    style={{ backgroundColor: color.value }}
                    onClick={() => {
                      setCurrentColor(color.value);
                      setShowColorPicker(false);
                    }}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {currentColor === color.value && (
                      <motion.div
                        className="check-mark"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        ✓
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="sparkler-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <Sparkles size={16} />
          <span>Click & drag to create sparklers!</span>
        </motion.div>
      </motion.div>

      {/* Active indicator */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            className="sparkler-cursor"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            style={{
              position: 'fixed',
              pointerEvents: 'none',
              zIndex: 10000,
              left: 0,
              top: 0,
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: '50%',
                backgroundColor: currentColor,
                boxShadow: `0 0 20px ${currentColor}`,
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VirtualSparklers;