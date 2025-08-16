import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { pharmacies as seedPharmacies, orders as seedOrders } from '../../data/mock';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function AdminDashboard() {
  const [pharmacies, setPharmacies] = useState(seedPharmacies);
  const [orders] = useState(seedOrders);

  const approve = (id, status) => setPharmacies(prev => prev.map(p => p.id === id ? { ...p, status } : p));

  const metrics = useMemo(() => ({
    pharmacies: pharmacies.length,
    approved: pharmacies.filter(p=>p.status==='Approved').length,
    totalOrders: orders.length,
    revenue: orders.reduce((s,o)=>s+o.total,0)
  }), [pharmacies, orders]);

  const lineData = useMemo(() => (
    Array.from({length: 12}).map((_,i)=>({ month: `M${i+1}`, revenue: Math.round(500 + Math.random()*500) }))
  ), []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-4 gap-4">
        <Stat title="Pharmacies" value={metrics.pharmacies} />
        <Stat title="Approved" value={metrics.approved} />
        <Stat title="Total Orders" value={metrics.totalOrders} />
        <Stat title="Revenue" value={`₹${metrics.revenue}`} />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-2 gap-6">
        <div className="card h-72">
          <h2 className="section-title">Revenue (Mock)</h2>
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={lineData}>
              <XAxis dataKey="month" /><YAxis /><Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="section-title">Manage Pharmacies</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-primary-700">
                  <th className="p-2">Name</th><th className="p-2">Location</th><th className="p-2">Owner</th><th className="p-2">Status</th><th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pharmacies.map(p => (
                  <tr key={p.id} className="border-t border-primary-100">
                    <td className="p-2">{p.name}</td>
                    <td className="p-2">{p.location}</td>
                    <td className="p-2">{p.owner}</td>
                    <td className="p-2">{p.status}</td>
                    <td className="p-2 flex gap-2">
                      <button className="btn-primary" onClick={()=>approve(p.id, 'Approved')}>Approve</button>
                      <button className="px-3 py-2 rounded-lg bg-red-100 text-red-700" onClick={()=>approve(p.id, 'Rejected')}>Reject</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card">
        <h2 className="section-title">Compliance & Reports</h2>
        <ul className="list-disc pl-5 text-sm text-primary-700 mt-2">
          <li>License checks (mock)</li>
          <li>Audit logs (mock)</li>
          <li>Data protection report (mock)</li>
        </ul>
      </motion.div>
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <div className="card text-center">
      <div className="text-sm text-primary-600">{title}</div>
      <div className="text-2xl font-semibold text-primary-800">{value}</div>
    </div>
  );
}
