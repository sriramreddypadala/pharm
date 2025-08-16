import { motion } from 'framer-motion';

export default function SectionTitle({ children, className = '', gradient = true }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`text-xl md:text-2xl font-bold ${
        gradient 
          ? 'bg-clip-text text-transparent bg-gradient-to-r from-primary-700 via-primary-600 to-blue-600' 
          : 'text-primary-800'
      } ${className}`}
    >
      {children}
    </motion.h2>
  );
}
