import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import Header from './components/Header';
import MenuBox from './components/MenuBox';
import ItemPopup from './components/ItemPopup';
import BillingPopup from './components/BillingPopup';
import SuccessMessage from './components/SuccessMessage';
import FloatingElements from './components/FloatingElements';

import './App.css';

function App() {
  const [isBoxOpen, setIsBoxOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // CART
  const [cart, setCart] = useState({});

  // FLOW
  const [showBilling, setShowBilling] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  /* ===== CART HELPERS ===== */

  // From ItemPopup
  const addToCart = (item, quantity) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: {
        ...item,
        quantity: (prev[item.id]?.quantity || 0) + quantity,
      },
    }));
  };

  // From BillingPopup (+)
  const addItemInCart = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: {
        ...item,
        quantity: prev[item.id].quantity + 1,
      },
    }));
  };

  // From BillingPopup (−)
  const removeItemFromCart = (item) => {
    setCart((prev) => {
      const qty = prev[item.id].quantity - 1;
      if (qty <= 0) {
        const updated = { ...prev };
        delete updated[item.id];
        return updated;
      }
      return {
        ...prev,
        [item.id]: { ...item, quantity: qty },
      };
    });
  };

  const isCartEmpty = Object.keys(cart).length === 0;

  return (
    <div className="app">
      <FloatingElements />
      <Header isLoaded={isLoaded} />

      <main className="main-content">
        <MenuBox
          isOpen={isBoxOpen}
          onClick={() => setIsBoxOpen(true)}
          onItemClick={setSelectedItem}
          onImFull={() => !isCartEmpty && setShowBilling(true)}
          disabledImFull={isCartEmpty}
        />
      </main>

      {/* ITEM POPUP */}
      <AnimatePresence>
        {selectedItem && (
          <ItemPopup
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
            onAddToCart={addToCart}
          />
        )}
      </AnimatePresence>

      {/* BILLING / CART */}
      <AnimatePresence>
        {showBilling && (
          <BillingPopup
            cart={cart}
            onAdd={addItemInCart}
            onRemove={removeItemFromCart}
            onClose={() => setShowBilling(false)}
            onProceed={() => {
              setShowBilling(false);
              setShowSuccess(true);
              setCart({});
              setIsBoxOpen(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* SUCCESS (ANIMATION ONLY) */}
      <AnimatePresence>
        {showSuccess && (
          <SuccessMessage
            onClose={() => setShowSuccess(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
