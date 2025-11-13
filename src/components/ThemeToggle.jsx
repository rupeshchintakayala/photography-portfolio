import { motion } from 'framer-motion'
import { FiSun, FiMoon } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full p-1 bg-gray-200 dark:bg-gray-700 transition-colors"
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      <motion.div
        className="w-5 h-5 rounded-full bg-white dark:bg-gray-900 flex items-center justify-center shadow-md"
        animate={{
          x: isDark ? 24 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30,
        }}
      >
        {isDark ? (
          <FiMoon className="w-3 h-3 text-blue-500" />
        ) : (
          <FiSun className="w-3 h-3 text-orange-500" />
        )}
      </motion.div>
    </motion.button>
  )
}

export default ThemeToggle

