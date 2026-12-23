
import { createContext, useContext, useState, useEffect } from "react";
import API from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    API.get("/api/auth/me")
      .then((res) => {
        setUser(res.data);
        console.log(res.data);
      })
      .catch((e) => {
        localStorage.removeItem("token");
        setUser(null);
        console.error(e);
      })
      .finally(() => setLoading(false));

  }, []);

  const login = async (username, password) => {

    const res = await API.post("/api/auth/login", {
      username,
      password
    });

    localStorage.setItem("token", res.data.token);

    setUser({
      username: res.data.username,
      name: res.data.name,
      roles: res.data.roles
    });

    return res.data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const isAdmin = user?.roles?.includes("ROLE_ADMIN") ?? false;

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, isAdmin, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
