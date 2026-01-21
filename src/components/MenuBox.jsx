import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { menuData } from '../data/menuData';
import CategorySection from './CategorySection';
import './MenuBox.css';

const MenuBox = ({
  isOpen,
  onClick,
  onItemClick,
  onImFull,
  disabledImFull,
}) => {
  const [hasLanded, setHasLanded] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHasLanded(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  // Wait for box to fully fade out before showing content
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setShowContent(true), 500);
      return () => clearTimeout(timer);
    } else {
      setShowContent(false);
    }
  }, [isOpen]);

  // Entry animation from corner
  const containerVariants = {
    initial: {
      x: 'calc(50vw - 100px)',
      y: 'calc(50vh - 100px)',
      rotate: 20,
      scale: 0.4,
      opacity: 0.9,
    },
    landed: {
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1.8,
        ease: [0.25, 0.1, 0.25, 1],
        x: { duration: 1.8, ease: [0.34, 1.56, 0.64, 1] },
        y: { duration: 1.8, ease: [0.34, 1.56, 0.64, 1] },
        rotate: { duration: 2, ease: 'easeOut' },
        scale: { duration: 1.5, ease: 'easeOut' },
      },
    },
  };

  // Box fades out quickly
  const lidVariants = {
    visible: {
      opacity: 1,
      scale: 1,
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  };

  // Content fades in after box is gone
  const contentVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  };

  return (
    <motion.div
      className={`menu-box ${isOpen ? 'open' : 'closed'} ${hasLanded ? 'landed' : ''}`}
      variants={containerVariants}
      initial="initial"
      animate="landed"
      onClick={!isOpen ? onClick : undefined}
      whileHover={!isOpen && hasLanded ? { scale: 1.03, y: -8, transition: { duration: 0.3 } } : {}}
    >
      {/* Pizza Box - only visible when closed */}
      <AnimatePresence mode="wait">
        {!isOpen && (
          <motion.div
            className="pizza-box-3d"
            variants={lidVariants}
            initial="visible"
            animate="visible"
            exit="exit"
          >
            <div className="box-lid-top">
              <div className="pizza-illustration">
                <svg viewBox="0 0 120 120" className="pizza-drawing">
                  <circle cx="60" cy="60" r="55" fill="none" stroke="#5c4033" strokeWidth="2" strokeDasharray="4 2"/>
                  <circle cx="60" cy="60" r="45" fill="none" stroke="#5c4033" strokeWidth="1.5"/>
                  <path d="M60 15 L60 105 M15 60 L105 60 M25 25 L95 95 M95 25 L25 95" stroke="#5c4033" strokeWidth="1" opacity="0.5"/>
                  <circle cx="40" cy="45" r="6" fill="none" stroke="#5c4033" strokeWidth="1.5"/>
                  <circle cx="75" cy="40" r="5" fill="none" stroke="#5c4033" strokeWidth="1.5"/>
                  <circle cx="55" cy="70" r="7" fill="none" stroke="#5c4033" strokeWidth="1.5"/>
                  <circle cx="80" cy="75" r="5" fill="none" stroke="#5c4033" strokeWidth="1.5"/>
                  <circle cx="35" cy="75" r="4" fill="none" stroke="#5c4033" strokeWidth="1.5"/>
                </svg>
              </div>

              <div className="doodles">
                <svg className="doodle doodle-slice" viewBox="0 0 40 40">
                  <path d="M20 5 L35 35 L5 35 Z" fill="none" stroke="#5c4033" strokeWidth="1.5"/>
                  <circle cx="15" cy="25" r="3" fill="none" stroke="#5c4033" strokeWidth="1"/>
                  <circle cx="25" cy="28" r="2" fill="none" stroke="#5c4033" strokeWidth="1"/>
                </svg>
                <svg className="doodle doodle-heart" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="none" stroke="#5c4033" strokeWidth="1.5"/>
                </svg>
                <svg className="doodle doodle-leaf" viewBox="0 0 24 24">
                  <path d="M6 21c3-3 9-6 15-6-3 3-6 9-6 15-3-3-9-6-9-9z" fill="none" stroke="#5c4033" strokeWidth="1.5"/>
                </svg>
              </div>

              <div className="brand-area">
                <span className="pizza-emoji">🍕</span>
                <p className="brand-tagline">Hot & Fresh</p>
              </div>

              <span className="corner-text corner-tl">Delicious</span>
              <span className="corner-text corner-tr">Italian</span>
              <span className="corner-text corner-bl">Fresh</span>
              <span className="corner-text corner-br">Tasty</span>
            </div>

            <div className="box-side box-side-front"></div>
            <div className="box-side box-side-right"></div>

            <div className="cta-area">
              <p>Tap to Open</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MENU CONTENT - only shows after box is completely gone */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            className="menu-content"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <motion.h2 className="menu-title" variants={itemVariants}>
              Our Exquisite Menu
            </motion.h2>

            <motion.div className="bento-grid">
              {Object.entries(menuData).map(([key, category], index) => (
                <motion.div key={key} variants={itemVariants}>
                  <CategorySection
                    category={category}
                    index={index}
                    onItemClick={onItemClick}
                  />
                </motion.div>
              ))}
            </motion.div>

            <motion.button
              className="add-to-cart-btn"
              variants={itemVariants}
              onClick={onImFull}
              disabled={disabledImFull}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                opacity: disabledImFull ? 0.4 : 1,
                cursor: disabledImFull ? 'not-allowed' : 'pointer',
              }}
            >
              I'm Full
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MenuBox;
