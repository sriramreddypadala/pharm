import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Landing() {
  const features = [
    { icon: '💊', title: 'Smart Inventory', desc: 'AI-powered stock management with expiry alerts', color: 'from-blue-400 to-blue-600' },
    { icon: '📊', title: 'Analytics Dashboard', desc: 'Real-time insights with beautiful charts', color: 'from-purple-400 to-purple-600' },
    { icon: '🔒', title: 'Secure & Compliant', desc: 'HIPAA compliant with end-to-end encryption', color: 'from-green-400 to-green-600' },
    { icon: '⚡', title: 'Lightning Fast', desc: 'Optimized performance for busy pharmacies', color: 'from-yellow-400 to-yellow-600' },
    { icon: '📱', title: 'Mobile Ready', desc: 'Works seamlessly on all devices', color: 'from-pink-400 to-pink-600' },
    { icon: '🤝', title: 'Easy Integration', desc: 'Connect with existing healthcare systems', color: 'from-indigo-400 to-indigo-600' }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl float" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-pink-400/20 to-blue-400/20 rounded-full blur-3xl float-delayed" />
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-r from-green-400/20 to-blue-400/20 rounded-full blur-3xl float" />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20 relative">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="inline-block"
          >
            <h1 className="text-4xl md:text-7xl font-black tracking-tight gradient-text-animated mb-6">
              PharmaX
            </h1>
            <div className="text-xl md:text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gray-600 to-gray-800 mb-8">
              Next-Generation Pharmacy Management
            </div>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Revolutionize your pharmacy operations with AI-powered inventory management, 
            real-time analytics, and seamless patient care coordination.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/login">
              <Button className="pulse-glow text-lg px-8 py-4">Get Started</Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" className="text-lg px-8 py-4">View Demo</Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Role Cards */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="grid md:grid-cols-3 gap-8 mb-20"
        >
          {[
            { role: 'patient', title: 'For Patients', desc: 'Order medicines, upload prescriptions, track deliveries', icon: '👤', path: '/login' },
            { role: 'pharmacist', title: 'For Pharmacists', desc: 'Manage inventory, process orders, validate prescriptions', icon: '⚕️', path: '/login' },
            { role: 'admin', title: 'For Admins', desc: 'Monitor operations, analytics, compliance reporting', icon: '👨‍💼', path: '/login' }
          ].map((item, i) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Link to={item.path}>
                <Card className="text-center hover:shadow-2xl transition-all duration-300 group">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                  <h3 className="text-xl font-bold text-primary-800 mb-2">{item.title}</h3>
                  <p className="text-primary-600 text-sm">{item.desc}</p>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 gradient-text-animated">
            Powerful Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.3 + i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="stagger-item"
              >
                <Card className="group hover:shadow-xl transition-all duration-300">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-white text-xl mb-4 group-hover:scale-110 transition-transform`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-primary-800 mb-2">{feature.title}</h3>
                  <p className="text-primary-600 text-sm">{feature.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
          className="text-center"
        >
          <Card className="bg-gradient-to-r from-primary-50/80 to-blue-50/80 shine">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-800 mb-4">
              Ready to Transform Your Pharmacy?
            </h2>
            <p className="text-primary-600 mb-6 max-w-2xl mx-auto">
              Join thousands of pharmacies already using PharmaX to streamline operations and improve patient care.
            </p>
            <Link to="/login">
              <Button className="pulse-glow text-lg px-8 py-4">Start Your Free Trial</Button>
            </Link>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
