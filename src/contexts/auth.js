import { createContext, useState } from "react";
import axios from "axios";

export const AuthContext = createContext({});

const API_URL = process.env.REACT_APP_API_URL;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState();

  const signin = async (email, password) => {
    try {
      const response = await axios.post(`${API_URL}/token/`, { email: email, password: password });
      if(response.data){
        localStorage.setItem("user", JSON.stringify(response.data));
        setUser({ email, password });
      }
    } catch (error) {
      return "E-mail ou senha incorretos";
      
    }
  };

  const signout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, signed: !!user, signin, signout }}>
      {children}
    </AuthContext.Provider>
  );
};
