import { motion } from 'framer-motion';
import './SuccessMessage.css';

const SuccessMessage = ({ onClose }) => {
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.3 }
    },
    exit: { 
      opacity: 0,
      transition: { delay: 0.3, duration: 0.3 }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0,
      rotate: -180,
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring',
        damping: 15,
        stiffness: 200,
      }
    },
    exit: {
      opacity: 0,
      scale: 0,
      rotate: 180,
      transition: {
        duration: 0.5,
      }
    }
  };

  const checkmarkVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: {
        delay: 0.5,
        duration: 0.8,
        ease: 'easeInOut',
      }
    }
  };

  const confettiColors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#a29bfe', '#f093fb'];

  return (
    <motion.div
      className="success-backdrop"
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onClick={onClose}
    >
      {/* Confetti */}
      <div className="confetti-container">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="confetti"
            style={{
              left: `${Math.random() * 100}%`,
              backgroundColor: confettiColors[Math.floor(Math.random() * confettiColors.length)],
              width: `${Math.random() * 10 + 5}px`,
              height: `${Math.random() * 10 + 5}px`,
            }}
            initial={{ 
              y: -20, 
              opacity: 0,
              rotate: 0,
            }}
            animate={{ 
              y: '100vh', 
              opacity: [0, 1, 1, 0],
              rotate: Math.random() * 720 - 360,
            }}
            transition={{
              duration: Math.random() * 2 + 2,
              delay: Math.random() * 0.5,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <motion.div
        className="success-card"
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="success-glow"></div>
        
        {/* Checkmark */}
        <motion.div 
          className="checkmark-container"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
        >
          <svg className="checkmark-svg" viewBox="0 0 100 100">
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#4ecdc4"
              strokeWidth="4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            />
            <motion.path
              d="M30 50 L45 65 L70 35"
              fill="none"
              stroke="#4ecdc4"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              variants={checkmarkVariants}
              initial="hidden"
              animate="visible"
            />
          </svg>
        </motion.div>

        {/* Success Text */}
        <motion.h2
          className="success-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          Order Confirmed! 🎉
        </motion.h2>

        {/* Continue Button */}
        <motion.button
          className="continue-btn"
          onClick={onClose}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Continue Browsing
        </motion.button>

        {/* Floating Emojis */}
        <motion.div
          className="floating-emojis"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {['🍽️', '⭐', '🎊', '💫'].map((emoji, i) => (
            <motion.span
              key={i}
              className="floating-emoji"
              animate={{
                y: [0, -20, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 2 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
              style={{
                left: `${15 + i * 25}%`,
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default SuccessMessage;
