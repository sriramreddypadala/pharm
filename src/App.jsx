import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import PatientDashboard from './pages/patient/Dashboard';
import PharmacistDashboard from './pages/pharmacist/Dashboard';
import AdminDashboard from './pages/admin/Dashboard';
import { useAuth } from './context/AuthContext.jsx';

export default function App() {
  const { user } = useAuth();

  const PrivateRoute = ({ children }) => {
    if (!user) return <Navigate to="/login" replace />;
    return children;
  };

  return (
    <div className="min-h-screen bg-animated-gradient">
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/patient" element={<PrivateRoute><PatientDashboard /></PrivateRoute>} />
        <Route path="/pharmacist" element={<PrivateRoute><PharmacistDashboard /></PrivateRoute>} />
        <Route path="/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
      </Routes>
    </div>
  );
}
