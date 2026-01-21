import { useState } from 'react';
import { motion } from 'framer-motion';
import './ItemPopup.css';

const ItemPopup = ({ item, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);

  const increase = () => setQuantity((q) => q + 1);
  const decrease = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  return (
    <motion.div
      className="popup-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="item-popup"
        initial={{ scale: 0.6, y: 100 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: -50 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>✕</button>

        <div className="popup-image-container">
          <img src={item.image} alt={item.name} className="popup-image" />
          <div className="image-shine"></div>
        </div>

        <div className="popup-content">
          <h2 className="popup-title">{item.name}</h2>
          <p className="popup-description">{item.description}</p>

          {/* Quantity */}
          <div className="popup-price-section">
            <button onClick={decrease}>−</button>
            <span>{quantity}</span>
            <button onClick={increase}>+</button>
          </div>

          {/* Add to cart */}
          <button
            className="add-to-cart-btn"
            onClick={() => {
              onAddToCart(item, quantity);
              onClose();
            }}
          >
            🛒 Add to Cart
          </button>

          {/* Continue */}
          <button
            className="continue-btn"
            onClick={onClose}
          >
            Continue Browsing
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ItemPopup;
