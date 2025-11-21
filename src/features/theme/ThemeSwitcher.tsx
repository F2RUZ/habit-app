import React from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';
import { motion } from 'framer-motion';

interface ThemeSwitcherProps {
  currentMode: 'light' | 'dark';
  onToggle: () => void;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ currentMode, onToggle }) => {
  const isDark = currentMode === 'dark';

  return (
    <motion.button
      onClick={onToggle}
      className="p-3 rounded-full fixed top-6 right-6 z-50 transition-colors duration-300 shadow-lg 
                 bg-glass-bg backdrop-blur-md dark:bg-dark-glass-bg border border-white/20 dark:border-gray-700"
      aria-label="Toggle theme"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        key={currentMode}
        initial={{ rotate: isDark ? 180 : -180, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        {isDark ? (
          <FiSun className="w-6 h-6 text-yellow-300" />
        ) : (
          <FiMoon className="w-6 h-6 text-gray-800" />
        )}
      </motion.div>
    </motion.button>
  );
};
