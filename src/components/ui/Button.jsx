export default function Button({ children, className = '', variant = 'primary', ...rest }) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';
  const variants = {
    primary: 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-[0_10px_30px_rgba(37,99,235,0.4)] hover:shadow-[0_12px_40px_rgba(37,99,235,0.5)] hover:brightness-105 focus-visible:ring-primary-500',
    outline: 'text-primary-700 ring-1 ring-primary-200 bg-white/40 hover:bg-white/60',
    subtle: 'bg-white/30 text-primary-800 ring-1 ring-white/50 hover:bg-white/50',
    danger: 'bg-gradient-to-r from-rose-500 to-rose-400 text-white hover:brightness-105',
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
