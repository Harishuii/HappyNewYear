import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Scene3D from '../components/Scene3D';
import FireworksCanvas from '../components/FireworksCanvas';
import CountdownTimer from '../components/CountdownTimer';
import MusicPlayer from '../components/MusicPlayer';
import ConfettiEffect from '../components/ConfettiEffect';
import VirtualSparklers from '../components/VirtualSparklers';
import { Sparkles, PartyPopper, Star } from 'lucide-react';
import '../styles/NewYear.css';
import '../styles/Sparklers.css';

const NewYearHome = () => {
  const [showConfetti, setShowConfetti] = useState(false);
  const { scrollYProgress } = useScroll();
  const containerRef = useRef(null);

  const opacity1 = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale1 = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);
  const opacity3 = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);
  const opacity4 = useTransform(scrollYProgress, [0.6, 0.8], [0, 1]);

  const [ref1, inView1] = useInView({ threshold: 0.3, triggerOnce: false });
  const [ref2, inView2] = useInView({ threshold: 0.3, triggerOnce: false });
  const [ref3, inView3] = useInView({ threshold: 0.3, triggerOnce: false });
  const [ref4, inView4] = useInView({ threshold: 0.3, triggerOnce: false });

  const handleClick = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  return (
    <div className="new-year-container" ref={containerRef}>
      <MusicPlayer />
      <FireworksCanvas />
      <VirtualSparklers />
      {showConfetti && <ConfettiEffect />}

      {/* Section 1: Hero with 3D Text */}
      <motion.section
        className="hero-section"
        style={{ opacity: opacity1, scale: scale1 }}
        onClick={handleClick}
      >
        <div className="hero-content">
          <Scene3D />
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hero-text"
          >
            <h1 className="main-title">
              <span className="year-text">2026</span>
            </h1>
            <p className="subtitle">A New Chapter Begins</p>
            <motion.div
              className="click-hint"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <PartyPopper className="icon" size={32} />
              <span>Click anywhere to celebrate!</span>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Section 2: Countdown Timer */}
      <motion.section
        ref={ref1}
        className="countdown-section"
        style={{ opacity: opacity2 }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView1 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="countdown-container"
        >
          <h2 className="section-title">
            <Sparkles className="inline-icon" />
            Countdown to New Year
            <Sparkles className="inline-icon" />
          </h2>
          <CountdownTimer targetDate={new Date('2026-01-01T00:00:00')} />
        </motion.div>
      </motion.section>

      {/* Section 3: Wishes & Goals */}
      <motion.section
        ref={ref2}
        className="wishes-section"
        style={{ opacity: opacity3 }}
      >
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={inView2 ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="wishes-content"
        >
          <h2 className="section-title gradient-text">Make Your Wishes</h2>
          <div className="wishes-grid">
            <motion.div
              className="wish-card"
              whileHover={{ scale: 1.05, rotateY: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Star className="wish-icon" size={48} />
              <h3>New Adventures</h3>
              <p>Embrace the unknown and create unforgettable memories</p>
            </motion.div>
            <motion.div
              className="wish-card"
              whileHover={{ scale: 1.05, rotateY: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Sparkles className="wish-icon" size={48} />
              <h3>Growth & Success</h3>
              <p>Achieve your goals and reach new heights</p>
            </motion.div>
            <motion.div
              className="wish-card"
              whileHover={{ scale: 1.05, rotateY: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <PartyPopper className="wish-icon" size={48} />
              <h3>Joy & Happiness</h3>
              <p>Fill every day with laughter and celebration</p>
            </motion.div>
          </div>
        </motion.div>
      </motion.section>

      {/* Section 4: Celebration Message */}
      <motion.section
        ref={ref3}
        className="celebration-section"
        style={{ opacity: opacity4 }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={inView3 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1 }}
          className="celebration-content"
        >
          <motion.h2
            className="celebration-title"
            animate={{
              textShadow: [
                '0 0 20px rgba(255,215,0,0.5)',
                '0 0 40px rgba(255,215,0,0.8)',
                '0 0 20px rgba(255,215,0,0.5)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            HAPPY NEW YEAR
          </motion.h2>
          <p className="celebration-message">
            Here's to new beginnings, endless possibilities,
            <br />
            and a year filled with wonder!
          </p>
        </motion.div>
      </motion.section>

      {/* Section 5: Final Message */}
      <motion.section ref={ref4} className="final-section">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={inView4 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="final-content"
        >
          <h3 className="final-title">2026</h3>
          <p className="final-message">Let's make it extraordinary together!</p>
          <motion.button
            className="celebrate-button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleClick}
          >
            <PartyPopper className="button-icon" />
            Celebrate Now!
          </motion.button>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default NewYearHome;