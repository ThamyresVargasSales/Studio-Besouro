import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#ffeb9b] via-lime-50 to-purple-50 flex flex-col items-center justify-center">
      {/* Logo */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1, ease: "easeOutBack" }}
        className="w-32 h-32 rounded-full overflow-hidden mb-8 shadow-2xl bg-gradient-to-br from-lime-100 to-purple-100"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="w-full h-full flex items-center justify-center text-6xl"
        >
          🪲
        </motion.div>
      </motion.div>

      {/* Studio Besouro Text */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-3xl mb-8 bg-gradient-to-r from-lime-600 to-purple-600 bg-clip-text text-transparent"
      >
        Studio Besouro
      </motion.h1>

      {/* Progress Container */}
      <div className="relative w-80">
        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="w-80 h-4 bg-white rounded-full shadow-inner overflow-hidden border-2 border-lime-200"
        >
          {/* Progress Fill */}
          <motion.div
            className="h-full bg-gradient-to-r from-lime-400 to-lime-500 rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </motion.div>

        {/* Animated Beetle - Walking on top of the bar */}
        <motion.div
          className="absolute w-10 h-10 z-10 transform -translate-x-1/2"
          style={{ 
            left: `${Math.max(5, Math.min(95, progress))}%`,
            top: '-18px'
          }}
          animate={{ 
            rotate: [0, 3, -3, 0],
            scaleX: progress > 50 ? 1 : 1, // Keep facing right direction
            y: [0, -1, 0, -1, 0] // Walking bounce
          }}
          transition={{ 
            rotate: { duration: 0.6, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 0.4, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <motion.div
            animate={{
              // Leg movement simulation
              skewX: [0, 2, 0, -2, 0]
            }}
            transition={{
              duration: 0.4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="w-full h-full text-4xl flex items-center justify-center">
              🪲
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Progress Text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="mt-4 text-lime-700"
      >
        {progress}%
      </motion.p>
    </div>
  );
}