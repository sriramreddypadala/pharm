import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { medicines as seedMedicines, orders as seedOrders } from '../../data/mock';
import { useAuth } from '../../context/AuthContext.jsx';

export default function PatientDashboard() {
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState(seedOrders);

  const filtered = useMemo(() => seedMedicines.filter(m =>
    (category === 'All' || m.category === category) &&
    (m.name.toLowerCase().includes(query.toLowerCase()))
  ), [query, category]);

  const addToCart = (item) => {
    setCart(prev => {
      const exists = prev.find(p => p.id === item.id);
      return exists ? prev.map(p => p.id === item.id ? { ...p, qty: p.qty + 1 } : p) : [...prev, { ...item, qty: 1 }];
    });
  };

  const checkout = () => {
    if (cart.length === 0) return;
    const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
    const order = { id: orders.length + 1, patient: user?.name || 'Mock Patient', items: cart.map(c => `${c.name} x${c.qty}`), total, status: 'Processing' };
    setOrders([order, ...orders]);
    setCart([]);
    alert('Checkout successful (mock). Download invoice as PDF (mock).');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card">
        <h2 className="section-title">Patient Profile</h2>
        <div className="mt-2 text-primary-700">Name: {user?.name || 'Mock Patient'} | Age: 29 | City: Hyderabad</div>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card md:col-span-2">
          <h2 className="section-title">Search Medicines</h2>
          <div className="mt-4 flex flex-col md:flex-row gap-3">
            <input placeholder="Search by name" value={query} onChange={(e)=>setQuery(e.target.value)} className="flex-1 rounded-lg border border-primary-200 p-2" />
            <select value={category} onChange={(e)=>setCategory(e.target.value)} className="rounded-lg border border-primary-200 p-2">
              <option>All</option>
              <option>OTC</option>
              <option>Prescription</option>
            </select>
          </div>
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(m => (
              <motion.div key={m.id} whileHover={{ scale: 1.02 }} className="card">
                <div className="font-semibold text-primary-800">{m.name}</div>
                <div className="text-sm text-primary-700">Price: ₹{m.price} | Stock: {m.stock}</div>
                <button onClick={()=>addToCart(m)} className="btn-primary mt-3 w-full">Add to Cart</button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card">
          <h2 className="section-title">Cart</h2>
          <div className="mt-2 space-y-3">
            <AnimatePresence>
              {cart.map(c => (
                <motion.div key={c.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="flex items-center justify-between">
                  <div className="text-primary-800">{c.name}</div>
                  <div className="text-sm text-primary-700">x{c.qty} — ₹{c.price * c.qty}</div>
                </motion.div>
              ))}
            </AnimatePresence>
            {cart.length === 0 && <div className="text-sm text-primary-600">Cart is empty</div>}
          </div>
          <button onClick={checkout} className="btn-primary w-full mt-4">Checkout (Mock)</button>
          <a className="text-sm text-primary-700 underline mt-2 inline-block" href="#" onClick={(e)=>e.preventDefault()}>Download Invoice (Mock)</a>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card">
        <h2 className="section-title">Upload Prescription (Mock)</h2>
        <input type="file" className="mt-3 w-full rounded-lg border border-primary-200 p-2" />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card">
        <h2 className="section-title">Order History</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-primary-700">
                <th className="p-2">ID</th>
                <th className="p-2">Items</th>
                <th className="p-2">Total</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id} className="border-t border-primary-100">
                  <td className="p-2">{o.id}</td>
                  <td className="p-2">{o.items.join(', ')}</td>
                  <td className="p-2">₹{o.total}</td>
                  <td className="p-2">{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
