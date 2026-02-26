import React, { useEffect, useState, createContext } from 'react';

export const AuthContext = createContext();

export default function AuthContextProvider({ children }) {
  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const tokenFromLocal = localStorage.getItem('token');
    const userIdFromLocal = localStorage.getItem('userId');
    if (tokenFromLocal) setToken(tokenFromLocal);
    if (userIdFromLocal) setUserId(userIdFromLocal);
  }, []);

  // derive userId from token when token changes
  useEffect(() => {
    if (!token) {
      setUserId(null);
      localStorage.removeItem('userId');
      return;
    }
    try {
      const parts = token.split('.');
      if (parts.length >= 2) {
        const payload = JSON.parse(atob(parts[1]));
        const id = payload.id || payload._id || payload.userId || null;
        if (id) {
          setUserId(id);
          localStorage.setItem('userId', id);
        }
      }
    } catch (e) {
      // token not JWT or parse failed; keep existing userId if any
      console.log('AuthContext: token parse failed', e);
    }
  }, [token]);

  return (
    <AuthContext.Provider value={{ token, setToken, userId }}>
      {children}
    </AuthContext.Provider>
  );
}