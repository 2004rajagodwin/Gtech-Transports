import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {

    if (!token) {
      setUser(null);
      return;
    }

    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    try {

      const payload = JSON.parse(atob(token.split(".")[1]));

      const currentUser = {

        email: payload.sub,

        roles:
          payload.roles ||
          payload.authorities ||
          (payload.role ? [payload.role] : [])

      };

      console.log("JWT Payload :", payload);
      console.log("Current User :", currentUser);

      setUser(currentUser);

    } catch (error) {

      console.error("Invalid Token");

      localStorage.removeItem("token");

      delete api.defaults.headers.common["Authorization"];

      setToken(null);

      setUser(null);

    }

  }, [token]);



  const login = async (email, password, expectedRole = null) => {

    const res = await api.post("/auth/login", {

      email,
      password

    });

    const jwt = res.data.token;

    localStorage.setItem("token", jwt);

    api.defaults.headers.common["Authorization"] = `Bearer ${jwt}`;

    const payload = JSON.parse(atob(jwt.split(".")[1]));

    const currentUser = {

      email: payload.sub,

      roles:
        payload.roles ||
        payload.authorities ||
        (payload.role ? [payload.role] : [])

    };

    if (
      expectedRole &&
      !currentUser.roles.includes(expectedRole)
    ) {

      throw new Error("Invalid Role");

    }

    console.log("Login User :", currentUser);

    setUser(currentUser);

    setToken(jwt);

    return currentUser;

  };



  const register = async (data) => {

    const res = await api.post("/auth/register", data);

    return res.data;

  };



  const logout = () => {

    localStorage.removeItem("token");

    delete api.defaults.headers.common["Authorization"];

    setUser(null);

    setToken(null);

    navigate("/login");

  };



  return (

    <AuthContext.Provider

      value={{

        user,

        token,

        login,

        register,

        logout,

        isAuthenticated: !!token

      }}

    >

      {children}

    </AuthContext.Provider>

  );

};

export const useAuth = () => useContext(AuthContext);