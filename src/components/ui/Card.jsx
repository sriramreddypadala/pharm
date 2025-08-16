import { motion } from 'framer-motion';

export default function Card({ children, className = '', hover = true, ...rest }) {
  return (
    <motion.div
      initial={{ y: 8, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={hover ? { y: -2, scale: 1.01 } : undefined}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className={`relative overflow-hidden rounded-2xl bg-white/60 dark:bg-white/10 ring-1 ring-white/40 backdrop-blur-xl shadow-[0_10px_40px_rgba(2,6,23,0.08)] ${className}`}
      {...rest}
    >
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/40 to-blue-50/30" />
      <div className="relative p-5">{children}</div>
    </motion.div>
  );
}
