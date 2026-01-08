import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const savedUser = localStorage.getItem('user');
    const savedIsAdmin = localStorage.getItem('isAdmin');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAdmin(savedIsAdmin === 'true');
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock authentication - in real app, this would call an API
    if (email === 'admin@poshak.com' && password === 'admin123') {
      const adminUser = { email, role: 'admin' };
      setUser(adminUser);
      setIsAdmin(true);
      localStorage.setItem('user', JSON.stringify(adminUser));
      localStorage.setItem('isAdmin', 'true');
      return { success: true, isAdmin: true };
    } else if (email && password) {
      // Mock regular user login
      const regularUser = { email, role: 'user' };
      setUser(regularUser);
      setIsAdmin(false);
      localStorage.setItem('user', JSON.stringify(regularUser));
      localStorage.setItem('isAdmin', 'false');
      return { success: true, isAdmin: false };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const register = (userData) => {
    // Mock registration - in real app, this would call an API
    const newUser = { ...userData, role: 'user' };
    setUser(newUser);
    setIsAdmin(false);
    localStorage.setItem('user', JSON.stringify(newUser));
    localStorage.setItem('isAdmin', 'false');
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem('user');
    localStorage.removeItem('isAdmin');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAdmin,
      loading,
      login,
      register,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}