import { motion } from 'framer-motion';
import './MenuItem.css';

const MenuItem = ({ item, categoryColor, index, onItemClick }) => {
  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        delay: index * 0.1,
        duration: 0.4,
      },
    },
  };

  return (
    <motion.div
      className="menu-item"
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      whileHover={{
        scale: 1.05,
        boxShadow: `0 15px 40px ${categoryColor}50`,
      }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onItemClick(item)}
      style={{ '--item-color': categoryColor }}
    >
      <div className="item-image-container">
        <img
          src={item.image}
          alt={item.name}
          className="item-image"
        />
        <div className="image-overlay">
          <span className="view-details">View Details</span>
        </div>
      </div>

      <div className="item-info">
        <h4 className="item-name">{item.name}</h4>
        <span className="item-price">₹{item.price}</span>
      </div>
    </motion.div>
  );
};

export default MenuItem;
