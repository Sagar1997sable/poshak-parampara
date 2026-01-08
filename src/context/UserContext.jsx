import { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Load all users (for admin)
    const savedUsers = localStorage.getItem('users');
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    } else {
      // Initialize with default admin user
      const defaultUsers = [{
        id: 1,
        mobileNumber: '9999999999',
        role: 'admin',
        registeredAt: new Date().toISOString()
      }];
      setUsers(defaultUsers);
      localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
  }, []);

  const registerUser = (mobileNumber) => {
    const newUser = {
      id: Date.now(),
      mobileNumber,
      role: 'user',
      registeredAt: new Date().toISOString()
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    setShowRegisterModal(false);
  };

  const loginAsAdmin = () => {
    const adminUser = users.find(u => u.role === 'admin');
    if (adminUser) {
      setUser(adminUser);
      localStorage.setItem('user', JSON.stringify(adminUser));
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <UserContext.Provider value={{
      user,
      users,
      showRegisterModal,
      setShowRegisterModal,
      registerUser,
      loginAsAdmin,
      logout
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}