import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Login() {
  const [role, setRole] = useState('patient');
  const navigate = useNavigate();
  const { login, user } = useAuth();
  
  const onSubmit = (e) => {
    e.preventDefault();
    login(role);
    navigate(`/${role}`);
  };

  const roles = [
    { value: 'patient', label: 'Patient', icon: '👤', desc: 'Order medicines & track prescriptions' },
    { value: 'pharmacist', label: 'Pharmacist', icon: '⚕️', desc: 'Manage inventory & process orders' },
    { value: 'admin', label: 'Admin', icon: '👨‍💼', desc: 'Monitor operations & analytics' }
  ];

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl float" />
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-gradient-to-r from-green-400/20 to-blue-400/20 rounded-full blur-3xl float-delayed" />
      </div>

      <div className="max-w-md w-full mx-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Card className="shine">
            <div className="text-center mb-6">
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="text-4xl mb-3"
              >
                🔐
              </motion.div>
              <h2 className="text-2xl font-bold gradient-text-animated mb-2">Welcome Back</h2>
              <p className="text-primary-600">Select your role to continue</p>
            </div>

            {user && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-4 p-3 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200"
              >
                <div className="text-sm text-green-700">
                  Currently logged in as <span className="font-semibold">{user.name}</span> ({user.role})
                </div>
              </motion.div>
            )}

            <form onSubmit={onSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-primary-700 mb-3">Choose Your Role</label>
                <div className="space-y-3">
                  {roles.map((roleOption, index) => (
                    <motion.label
                      key={roleOption.value}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        role === roleOption.value
                          ? 'border-primary-500 bg-gradient-to-r from-primary-50 to-blue-50 shadow-lg'
                          : 'border-gray-200 hover:border-primary-300 hover:shadow-md'
                      }`}
                    >
                      <input
                        type="radio"
                        value={roleOption.value}
                        checked={role === roleOption.value}
                        onChange={(e) => setRole(e.target.value)}
                        className="sr-only"
                      />
                      <div className="text-2xl mr-3">{roleOption.icon}</div>
                      <div className="flex-1">
                        <div className="font-semibold text-primary-800">{roleOption.label}</div>
                        <div className="text-sm text-primary-600">{roleOption.desc}</div>
                      </div>
                      {role === roleOption.value && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center"
                        >
                          <div className="w-2 h-2 bg-white rounded-full" />
                        </motion.div>
                      )}
                    </motion.label>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Button className="w-full pulse-glow text-lg py-3">
                  Continue to Dashboard
                </Button>
              </motion.div>
            </form>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
