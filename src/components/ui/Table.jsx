import { motion } from 'framer-motion';

export default function Table({ children, className = '' }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white/40 backdrop-blur-sm ring-1 ring-white/60 shadow-lg">
      <div className="overflow-x-auto">
        <table className={`min-w-full ${className}`}>
          {children}
        </table>
      </div>
    </div>
  );
}

export function TableHeader({ children }) {
  return (
    <thead className="bg-gradient-to-r from-primary-50/80 to-blue-50/80">
      <tr>{children}</tr>
    </thead>
  );
}

export function TableHeaderCell({ children, className = '' }) {
  return (
    <th className={`px-4 py-3 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider ${className}`}>
      {children}
    </th>
  );
}

export function TableBody({ children }) {
  return <tbody className="divide-y divide-white/20">{children}</tbody>;
}

export function TableRow({ children, className = '', index = 0 }) {
  return (
    <motion.tr
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
      className={`transition-colors ${className}`}
    >
      {children}
    </motion.tr>
  );
}

export function TableCell({ children, className = '' }) {
  return (
    <td className={`px-4 py-3 text-sm text-primary-800 ${className}`}>
      {children}
    </td>
  );
}
