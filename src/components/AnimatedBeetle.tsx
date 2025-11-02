import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function AnimatedBeetle() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const moveInterval = setInterval(() => {
      setPosition((prev) => {
        const newX = prev.x + (direction * 1.5);
        
        // Change direction when reaching edges
        if (newX > window.innerWidth - 60 || newX < 0) {
          setDirection(-direction);
          return { x: Math.max(0, Math.min(window.innerWidth - 60, newX)), y: prev.y };
        }
        
        return { x: newX, y: prev.y };
      });
    }, 150);

    // Change vertical position occasionally
    const verticalInterval = setInterval(() => {
      setPosition((prev) => ({
        ...prev,
        y: Math.random() * (window.innerHeight - 150) + 100
      }));
    }, 12000);

    return () => {
      clearInterval(moveInterval);
      clearInterval(verticalInterval);
    };
  }, [direction]);

  return (
    <motion.div
      className="fixed pointer-events-none z-40"
      animate={{
        x: position.x,
        y: position.y,
        scaleX: direction,
      }}
      transition={{
        x: { duration: 0.15 },
        y: { duration: 3, ease: "easeInOut" },
        scaleX: { duration: 0.3 }
      }}
      style={{ left: 0, top: 0 }}
    >
      <motion.div
        animate={{ 
          rotate: [0, 3, -3, 0],
          y: [0, -2, 0, -1, 0]
        }}
        transition={{ 
          rotate: { duration: 0.8, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 0.6, repeat: Infinity, ease: "easeInOut" }
        }}
        className="w-14 h-14 text-5xl flex items-center justify-center filter drop-shadow-lg"
      >
        🪲
      </motion.div>
    </motion.div>
  );
}