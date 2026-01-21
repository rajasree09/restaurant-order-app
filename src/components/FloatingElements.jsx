import { motion } from 'framer-motion';
import './FloatingElements.css';

const FloatingElements = () => {
  return (
    <div className="floating-elements">
      {/* Subtle sparkle particles */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="sparkle-particle"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.7, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.6,
            ease: 'easeInOut',
          }}
          style={{
            left: `${8 + i * 9}%`,
            top: `${15 + (i % 4) * 22}%`,
          }}
        />
      ))}

      {/* Background gradient orbs */}
      <div className="gradient-orb orb-1"></div>
      <div className="gradient-orb orb-2"></div>
    </div>
  );
};

export default FloatingElements;
