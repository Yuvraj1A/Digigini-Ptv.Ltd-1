import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null); 

  useEffect(() => {
    const token = localStorage.getItem("authToken");
console.log("AUTH INIT → token = ", token);
    if (token) {
      console.log("SETTING AUTH =", token);
      setAuth(token);     
    } else {
      console.log("NO TOKEN — SET AUTH FALSE");
      setAuth(false);    
    }
  }, []);

  const login = (token) => {
    localStorage.setItem("authToken", token);
    setAuth(token);
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    setAuth(false);
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
