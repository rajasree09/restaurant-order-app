import { motion } from 'framer-motion';
import './Header.css';

const Header = ({ isLoaded }) => {
  return (
    <motion.header
      className="header"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="header-content">
        <motion.div
          className="logo-section"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <motion.span
            className="logo-icon"
            animate={{
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            🍽️
          </motion.span>
          <div className="logo-text">
            <h1>Gourmet Delights</h1>
            <span className="tagline">Fine Dining Experience</span>
          </div>
        </motion.div>

        <motion.nav
          className="nav-section"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <motion.a
            href="#"
            className="nav-link active"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Menu
          </motion.a>
          <motion.a
            href="#"
            className="nav-link"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            About
          </motion.a>
          <motion.a
            href="#"
            className="nav-link"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact
          </motion.a>
          <motion.button
            className="reserve-btn"
            whileHover={{ scale: 1.05, boxShadow: '0 5px 20px rgba(255, 215, 0, 0.4)' }}
            whileTap={{ scale: 0.95 }}
          >
            Reserve Table
          </motion.button>
        </motion.nav>

        <motion.div
          className="mobile-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span></span>
          <span></span>
          <span></span>
        </motion.div>
      </div>

      <motion.div
        className="header-glow"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      />
    </motion.header>
  );
};

export default Header;
