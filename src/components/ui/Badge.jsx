import { motion } from 'framer-motion';

export default function Badge({ children, variant = 'default', className = '', ...rest }) {
  const variants = {
    default: 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800',
    success: 'bg-gradient-to-r from-emerald-400 to-emerald-500 text-white shadow-emerald-200',
    warning: 'bg-gradient-to-r from-amber-400 to-amber-500 text-white shadow-amber-200',
    danger: 'bg-gradient-to-r from-rose-400 to-rose-500 text-white shadow-rose-200',
    info: 'bg-gradient-to-r from-blue-400 to-blue-500 text-white shadow-blue-200',
    pending: 'bg-gradient-to-r from-orange-400 to-orange-500 text-white shadow-orange-200',
    approved: 'bg-gradient-to-r from-green-400 to-green-500 text-white shadow-green-200',
  };

  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold shadow-lg ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </motion.span>
  );
}
