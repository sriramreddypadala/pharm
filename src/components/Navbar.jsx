import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';
import Button from './ui/Button';

export default function Navbar() {
  const { user, logout } = useAuth();
  
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }} 
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 mx-2 mt-2"
    >
      <div className="relative overflow-hidden rounded-2xl bg-white/70 backdrop-blur-xl ring-1 ring-white/60 shadow-lg soft-shadow">
        <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-blue-50/30 to-white/40" />
        <div className="relative max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl">💊</span>
              <span className="font-black text-xl gradient-text-animated">PharmaX</span>
            </Link>
          </motion.div>
          
          <div className="flex items-center gap-3">
            {user ? (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3"
              >
                {user.role === 'patient' && (
                  <NavLink to="/patient">
                    {({ isActive }) => (
                      <Button variant={isActive ? 'primary' : 'subtle'}>
                        👤 Patient
                      </Button>
                    )}
                  </NavLink>
                )}
                {user.role === 'pharmacist' && (
                  <NavLink to="/pharmacist">
                    {({ isActive }) => (
                      <Button variant={isActive ? 'primary' : 'subtle'}>
                        ⚕️ Pharmacist
                      </Button>
                    )}
                  </NavLink>
                )}
                {user.role === 'admin' && (
                  <NavLink to="/admin">
                    {({ isActive }) => (
                      <Button variant={isActive ? 'primary' : 'subtle'}>
                        👨‍💼 Admin
                      </Button>
                    )}
                  </NavLink>
                )}
                
                <motion.div 
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  className="px-3 py-2 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 text-primary-800 font-medium"
                >
                  {user.name}
                </motion.div>
                
                <Button variant="danger" onClick={logout}>
                  Logout
                </Button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <Link to="/login">
                  <Button className="pulse-glow">Login</Button>
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
