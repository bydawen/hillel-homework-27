import { createContext, useState } from 'react'

export const AuthorizationContext = createContext(false);

export function AuthorizationProvider({ children }) {
  const [isAuthorized, setIsAuthorized] = useState(() => {
    return JSON.parse(localStorage.getItem('isAuthorized')) || false;
  });

  const authorize = (login, password) => {
    if (login === 'admin' && password === 'admin') {
      setIsAuthorized(true);
      localStorage.setItem("isAuthorized", "true");

      return true;
    }

    return false;
  };

  const logout = () => {
    setIsAuthorized(false);
    localStorage.removeItem("isAuthorized");
  }

  const contextValue = { isAuthorized, authorize, logout };

  return (
    <AuthorizationContext.Provider value={contextValue}>
      {children}
    </AuthorizationContext.Provider>
  );
}
