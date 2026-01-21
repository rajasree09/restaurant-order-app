import { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import MenuItem from './MenuItem';
import './CategorySection.css';

const CategorySection = ({ category, categoryKey, index, onItemClick }) => {
  const scrollRef = useRef(null);
  const animationRef = useRef(null);
  const scrollAmountRef = useRef(0);
  const [isPaused, setIsPaused] = useState(false);

  const stopScroll = useCallback(() => {
    setIsPaused(true);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  }, []);

  const startScroll = useCallback(() => {
    setIsPaused(false);
  }, []);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scrollSpeed = 0.4;

    const autoScroll = () => {
      if (!scrollContainer || isPaused) {
        return;
      }
      
      scrollAmountRef.current += scrollSpeed;
      const maxScroll = scrollContainer.scrollHeight - scrollContainer.clientHeight;
      
      if (maxScroll > 0) {
        if (scrollAmountRef.current >= maxScroll) {
          scrollAmountRef.current = 0;
        }
        scrollContainer.scrollTop = scrollAmountRef.current;
      }
      animationRef.current = requestAnimationFrame(autoScroll);
    };

    const timer = setTimeout(() => {
      if (!isPaused) {
        animationRef.current = requestAnimationFrame(autoScroll);
      }
    }, 1500 + index * 300);

    return () => {
      clearTimeout(timer);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [index, isPaused]);

  // Restart scrolling when unpaused
  useEffect(() => {
    if (!isPaused) {
      const scrollContainer = scrollRef.current;
      if (!scrollContainer) return;

      const scrollSpeed = 0.4;

      const autoScroll = () => {
        if (!scrollContainer || isPaused) {
          return;
        }
        
        scrollAmountRef.current += scrollSpeed;
        const maxScroll = scrollContainer.scrollHeight - scrollContainer.clientHeight;
        
        if (maxScroll > 0) {
          if (scrollAmountRef.current >= maxScroll) {
            scrollAmountRef.current = 0;
          }
          scrollContainer.scrollTop = scrollAmountRef.current;
        }
        animationRef.current = requestAnimationFrame(autoScroll);
      };

      animationRef.current = requestAnimationFrame(autoScroll);

      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    }
  }, [isPaused]);

  const containerVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: index * 0.15,
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1],
      }
    }
  };

  const handleContainerEnter = () => {
    stopScroll();
  };

  const handleContainerLeave = () => {
    startScroll();
  };

  return (
    <motion.div
      className="category-section"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      onMouseEnter={handleContainerEnter}
      onMouseLeave={handleContainerLeave}
      style={{
        '--category-color': category.color,
      }}
    >
      <div className="category-header">
        <span className="category-emoji">{category.emoji}</span>
        <h3 className="category-name">{category.name}</h3>
      </div>
      
      <div className="items-scroll-container" ref={scrollRef}>
        <div className="items-grid">
          {category.items.map((item, itemIndex) => (
            <MenuItem
              key={item.id}
              item={item}
              categoryColor={category.color}
              index={itemIndex}
              onItemClick={onItemClick}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default CategorySection;
