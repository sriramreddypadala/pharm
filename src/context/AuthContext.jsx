import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { role: 'patient'|'pharmacist'|'admin', name: string }

  const login = (role) => {
    const nameMap = {
      patient: 'Mock Patient',
      pharmacist: 'Mock Pharmacist',
      admin: 'Mock Admin',
    };
    setUser({ role, name: nameMap[role] || 'User' });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
