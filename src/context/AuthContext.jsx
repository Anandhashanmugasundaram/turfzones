// import React, { createContext, useContext, useState, useEffect } from 'react';
// import api from '../utils/api';

// const AuthContext = createContext(null);

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(() => localStorage.getItem('turfzone_auth_token'));
//   const [isLoading, setIsLoading] = useState(true);
//   const [authModalOpen, setAuthModalOpen] = useState(false);
//   const [authModalMode, setAuthModalMode] = useState('login'); // 'login' | 'register'

//   useEffect(() => {
//     const checkAuth = async () => {
//       const storedToken = localStorage.getItem('turfzone_auth_token');
//       if (storedToken) {
//         try {
//           const res = await api.get('/auth/me');
//           if (res.data && res.data.user) {
//             setUser(res.data.user);
//           }
//         } catch (err) {
//           console.error('Session expired or invalid:', err);
//           localStorage.removeItem('turfzone_auth_token');
//           setToken(null);
//           setUser(null);
//         }
//       }
//       setIsLoading(false);
//     };

//     checkAuth();
//   }, []);

//   const login = async (email, password) => {
//     try {
//       const res = await api.post('/auth/login', { email, password });
//       const { token: newToken, user: userData } = res.data;
//       localStorage.setItem('turfzone_auth_token', newToken);
//       setToken(newToken);
//       setUser(userData);
//       setAuthModalOpen(false);
//       return { success: true, user: userData };
//     } catch (err) {
//       const msg = err.response?.data?.error || 'Login failed. Check your credentials.';
//       return { success: false, error: msg };
//     }
//   };

//   const register = async (formData) => {
//     try {
//       const res = await api.post('/auth/register', formData);
//       const { token: newToken, user: userData } = res.data;
//       localStorage.setItem('turfzone_auth_token', newToken);
//       setToken(newToken);
//       setUser(userData);
//       setAuthModalOpen(false);
//       return { success: true, user: userData };
//     } catch (err) {
//       const msg = err.response?.data?.error || 'Registration failed.';
//       return { success: false, error: msg };
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem('turfzone_auth_token');
//     setToken(null);
//     setUser(null);
//   };

//   const quickSwitch = async (targetRole) => {
//     if (targetRole === 'admin') {
//       return login('admin@turfzone.com', 'admin123');
//     } else if (targetRole === 'staff') {
//       return login('staff@turfzone.com', 'staff123');
//     } else {
//       return login('rahul@example.com', 'user123');
//     }
//   };

//   const openAuthModal = (mode = 'login') => {
//     setAuthModalMode(mode);
//     setAuthModalOpen(true);
//   };

//   const closeAuthModal = () => {
//     setAuthModalOpen(false);
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         token,
//         isLoading,
//         isAdmin: user?.role === 'admin' || user?.role === 'staff',
//         login,
//         register,
//         logout,
//         quickSwitch,
//         authModalOpen,
//         authModalMode,
//         openAuthModal,
//         closeAuthModal,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);



import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const USERS_KEY = 'turfzone_users';
const TOKEN_KEY = 'turfzone_auth_token';
const CURRENT_USER_KEY = 'turfzone_current_user';

// Default demo users
const defaultUsers = [
  {
    id: 'admin-1',
    name: 'Admin',
    email: 'admin@turfzone.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    id: 'staff-1',
    name: 'Staff',
    email: 'staff@turfzone.com',
    password: 'staff123',
    role: 'staff',
  },
  {
    id: 'user-1',
    name: 'Rahul',
    email: 'rahul@example.com',
    password: 'user123',
    role: 'user',
  },
];

const getUsers = () => {
  const storedUsers = localStorage.getItem(USERS_KEY);

  if (storedUsers) {
    return JSON.parse(storedUsers);
  }

  localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
  return defaultUsers;
};

const generateToken = (user) => {
  return `turfzone_${user.id}_${Date.now()}`;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [token, setToken] = useState(() =>
    localStorage.getItem(TOKEN_KEY)
  );

  const [isLoading, setIsLoading] = useState(true);

  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [authModalMode, setAuthModalMode] = useState('login');

  // Restore logged-in user from localStorage
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem(CURRENT_USER_KEY);
      const storedToken = localStorage.getItem(TOKEN_KEY);

      if (storedUser && storedToken) {
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
      }
    } catch (error) {
      console.error('Failed to restore user:', error);

      localStorage.removeItem(CURRENT_USER_KEY);
      localStorage.removeItem(TOKEN_KEY);

      setUser(null);
      setToken(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // LOGIN
  const login = async (email, password) => {
    try {
      const users = getUsers();

      const foundUser = users.find(
        (u) =>
          u.email.toLowerCase() === email.toLowerCase() &&
          u.password === password
      );

      if (!foundUser) {
        return {
          success: false,
          error: 'Invalid email or password.',
        };
      }

      const userData = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role,
      };

      const newToken = generateToken(userData);

      localStorage.setItem(TOKEN_KEY, newToken);
      localStorage.setItem(
        CURRENT_USER_KEY,
        JSON.stringify(userData)
      );

      setToken(newToken);
      setUser(userData);
      setAuthModalOpen(false);

      return {
        success: true,
        user: userData,
      };
    } catch (error) {
      console.error('Login error:', error);

      return {
        success: false,
        error: 'Login failed.',
      };
    }
  };

  // REGISTER
  const register = async (formData) => {
    try {
      const users = getUsers();

      const email = formData.email?.trim().toLowerCase();

      if (!email) {
        return {
          success: false,
          error: 'Email is required.',
        };
      }

      const existingUser = users.find(
        (u) => u.email.toLowerCase() === email
      );

      if (existingUser) {
        return {
          success: false,
          error: 'An account with this email already exists.',
        };
      }

      const newUser = {
        id: `user-${Date.now()}`,
        name:
          formData.name ||
          formData.fullName ||
          'TurfZone User',
        email,
        password: formData.password || '',
        role: 'user',
      };

      const updatedUsers = [...users, newUser];

      localStorage.setItem(
        USERS_KEY,
        JSON.stringify(updatedUsers)
      );

      const userData = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      };

      const newToken = generateToken(userData);

      localStorage.setItem(TOKEN_KEY, newToken);

      localStorage.setItem(
        CURRENT_USER_KEY,
        JSON.stringify(userData)
      );

      setToken(newToken);
      setUser(userData);
      setAuthModalOpen(false);

      return {
        success: true,
        user: userData,
      };
    } catch (error) {
      console.error('Registration error:', error);

      return {
        success: false,
        error: 'Registration failed.',
      };
    }
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(CURRENT_USER_KEY);

    setToken(null);
    setUser(null);
  };

  // QUICK SWITCH
  const quickSwitch = async (targetRole) => {
    if (targetRole === 'admin') {
      return login(
        'admin@turfzone.com',
        'admin123'
      );
    }

    if (targetRole === 'staff') {
      return login(
        'staff@turfzone.com',
        'staff123'
      );
    }

    return login(
      'rahul@example.com',
      'user123'
    );
  };

  const openAuthModal = (mode = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,

        isAdmin:
          user?.role === 'admin' ||
          user?.role === 'staff',

        login,
        register,
        logout,
        quickSwitch,

        authModalOpen,
        authModalMode,

        openAuthModal,
        closeAuthModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);