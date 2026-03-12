/**
 * Hook personalizado para autenticación
 */
import { useState, useCallback } from 'react';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem('authToken');
  });

  const [userType, setUserType] = useState(() => {
    return localStorage.getItem('userType') || 'admin';
  });

  const login = useCallback((token, type = 'admin') => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('userType', type);
    setIsAuthenticated(true);
    setUserType(type);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userType');
    setIsAuthenticated(false);
    setUserType('admin');
  }, []);

  return {
    isAuthenticated,
    userType,
    login,
    logout,
  };
};

export default useAuth;
