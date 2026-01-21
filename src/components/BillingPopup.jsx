import { motion } from 'framer-motion';

const BillingPopup = ({ cart, onAdd, onRemove, onClose, onProceed }) => {
  const items = Object.values(cart);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <motion.div
      className="success-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="success-card"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="success-title">Your Cart 🛒</h2>

        {/* CART ITEMS */}
        <div className="order-details">
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem',
                gap: '1rem',
              }}
            >
              {/* Item info */}
              <div style={{ flex: 1 }}>
                <strong>{item.name}</strong>
                <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>
                  ₹{item.price} × {item.quantity}
                </div>
              </div>

              {/* Quantity controls */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                }}
              >
                <motion.button
                  onClick={() => onRemove(item)}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.85 }}
                  transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 15,
                  }}
                >
                  −
                </motion.button>

                <span
                  style={{
                    minWidth: 22,
                    textAlign: 'center',
                    fontWeight: 600,
                  }}
                >
                  {item.quantity}
                </span>

                <motion.button
                  onClick={() => onAdd(item)}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.85 }}
                  transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 15,
                  }}
                >
                  +
                </motion.button>
              </div>

              {/* Subtotal */}
              <div style={{ fontWeight: 600, minWidth: 70, textAlign: 'right' }}>
                ₹{item.price * item.quantity}
              </div>
            </div>
          ))}
        </div>

        {/* TOTAL */}
        <div className="price-display">
          <span className="price-text">Grand Total</span>
          <span className="price-amount">₹{total}</span>
        </div>

        {/* ACTION BUTTONS */}
        <button
          className="add-to-cart-btn"
          onClick={onProceed}
          disabled={items.length === 0}
        >
          Proceed Payment
        </button>

        <button
          className="continue-btn"
          onClick={onClose}
        >
          Continue Browsing
        </button>
      </motion.div>
    </motion.div>
  );
};

export default BillingPopup;
