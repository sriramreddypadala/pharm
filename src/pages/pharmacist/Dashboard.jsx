import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { medicines as seedMedicines, prescriptions as seedPrescriptions, orders as seedOrders } from '../../data/mock';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function PharmacistDashboard() {
  const [inventory, setInventory] = useState(seedMedicines);
  const [prescriptions, setPrescriptions] = useState(seedPrescriptions);
  const [orders, setOrders] = useState(seedOrders);

  const lowStock = useMemo(() => inventory.filter(m => m.stock <= 50), [inventory]);
  const expiring = useMemo(() => inventory.filter(m => m.expiry <= '2025-12'), [inventory]);

  const [form, setForm] = useState({ name: '', batch: '', expiry: '', stock: 0, price: 0, category: 'OTC' });
  const addMedicine = (e) => {
    e.preventDefault();
    if (!form.name) return;
    setInventory(prev => [...prev, { id: prev.length + 1, ...form, stock: Number(form.stock), price: Number(form.price) }]);
    setForm({ name: '', batch: '', expiry: '', stock: 0, price: 0, category: 'OTC' });
  };
  const deleteMedicine = (id) => setInventory(prev => prev.filter(m => m.id !== id));

  const approveRx = (id, status) => setPrescriptions(prev => prev.map(p => p.id === id ? { ...p, status } : p));
  const processOrder = (id, status) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));

  const salesByCategory = useMemo(() => (
    [
      { name: 'OTC', value: inventory.filter(m => m.category==='OTC').length * 100 },
      { name: 'Prescription', value: inventory.filter(m => m.category==='Prescription').length * 150 },
    ]
  ), [inventory]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-3 gap-6">
        <div className="card">
          <h2 className="section-title">Inventory</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-primary-700">
                  <th className="p-2">Name</th><th className="p-2">Stock</th><th className="p-2">Price</th><th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map(m => (
                  <tr key={m.id} className="border-t border-primary-100">
                    <td className="p-2">{m.name}</td>
                    <td className="p-2">{m.stock}</td>
                    <td className="p-2">₹{m.price}</td>
                    <td className="p-2"><button className="text-red-600" onClick={()=>deleteMedicine(m.id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <form onSubmit={addMedicine} className="mt-4 grid grid-cols-2 gap-2">
            <input placeholder="Name" className="border rounded p-2" value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})}/>
            <input placeholder="Batch" className="border rounded p-2" value={form.batch} onChange={(e)=>setForm({...form, batch:e.target.value})}/>
            <input placeholder="Expiry YYYY-MM" className="border rounded p-2" value={form.expiry} onChange={(e)=>setForm({...form, expiry:e.target.value})}/>
            <input type="number" placeholder="Stock" className="border rounded p-2" value={form.stock} onChange={(e)=>setForm({...form, stock:e.target.value})}/>
            <input type="number" placeholder="Price" className="border rounded p-2" value={form.price} onChange={(e)=>setForm({...form, price:e.target.value})}/>
            <select className="border rounded p-2" value={form.category} onChange={(e)=>setForm({...form, category:e.target.value})}>
              <option>OTC</option><option>Prescription</option>
            </select>
            <button className="btn-primary col-span-2">Add Medicine</button>
          </form>
        </div>

        <div className="card">
          <h2 className="section-title">Prescriptions</h2>
          <div className="mt-3 space-y-3">
            {prescriptions.map(p => (
              <div key={p.id} className="rounded-lg border border-primary-100 p-3">
                <div className="font-medium text-primary-800">{p.patient} — {p.doctor}</div>
                <div className="text-sm text-primary-700">{p.medicines.join(', ')}</div>
                <div className="text-sm mt-1">Status: {p.status}</div>
                <div className="mt-2 flex gap-2">
                  <button className="btn-primary" onClick={()=>approveRx(p.id, 'Approved')}>Approve</button>
                  <button className="px-3 py-2 rounded-lg bg-red-100 text-red-700" onClick={()=>approveRx(p.id, 'Rejected')}>Reject</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Orders</h2>
          <div className="mt-3 space-y-3">
            {orders.map(o => (
              <div key={o.id} className="rounded-lg border border-primary-100 p-3">
                <div className="font-medium text-primary-800">{o.patient}</div>
                <div className="text-sm text-primary-700">{o.items.join(', ')}</div>
                <div className="text-sm mt-1">Total: ₹{o.total}</div>
                <div className="text-sm">Status: {o.status}</div>
                <div className="mt-2 flex gap-2">
                  <button className="btn-primary" onClick={()=>processOrder(o.id, 'Processing')}>Process</button>
                  <button className="px-3 py-2 rounded-lg bg-green-100 text-green-700" onClick={()=>processOrder(o.id, 'Delivered')}>Mark Delivered</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-2 gap-6">
        <div className="card h-72">
          <h2 className="section-title">Sales Summary</h2>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={inventory.slice(0,6).map(m=>({ name: m.name.split(' ')[0], sales: m.price }))}>
              <XAxis dataKey="name" /><YAxis /><Tooltip />
              <Bar dataKey="sales" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card h-72">
          <h2 className="section-title">Category Mix</h2>
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie data={salesByCategory} dataKey="value" nameKey="name" outerRadius={80} fill="#8884d8" label>
                {salesByCategory.map((e, i)=> <Cell key={i} fill={i? '#2563eb':'#60a5fa'} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card">
        <h2 className="section-title">Alerts</h2>
        <div className="mt-3 grid md:grid-cols-2 gap-4">
          <div>
            <div className="font-semibold text-primary-800">Low Stock</div>
            <ul className="list-disc pl-5 text-sm text-primary-700">
              {lowStock.map(m => <li key={m.id}>{m.name} — {m.stock} left</li>)}
              {lowStock.length===0 && <li>None</li>}
            </ul>
          </div>
          <div>
            <div className="font-semibold text-primary-800">Expiring Soon</div>
            <ul className="list-disc pl-5 text-sm text-primary-700">
              {expiring.map(m => <li key={m.id}>{m.name} — exp {m.expiry}</li>)}
              {expiring.length===0 && <li>None</li>}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
