  import { createContext, useContext, useEffect, useState } from "react";
  import { useNavigate } from "react-router-dom";
  import api, { setAccessToken } from "../api/axiosConfig";

  const AuthContext = createContext();

  const parseUserFromToken = (token) => {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return {
      email: payload.sub,
      roles:
        payload.roles ||
        payload.authorities ||
        (payload.role ? [payload.role] : []),
    };
  };

  export const AuthProvider = ({ children }) => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem("token"));

    const clearSession = () => {
      setAccessToken(null);
      setToken(null);
      setUser(null);
    };

    const applyAuthResponse = (authResponse) => {
      const accessToken = authResponse.accessToken || authResponse.token;
      setAccessToken(accessToken);
      setToken(accessToken);
      setUser(parseUserFromToken(accessToken));
      return parseUserFromToken(accessToken);
    };

    useEffect(() => {
      if (!token) {
        setUser(null);
        return;
      }

      setAccessToken(token);

      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        if (payload.exp && payload.exp * 1000 < Date.now()) {
          api.post("/auth/refresh")
            .then((res) => applyAuthResponse(res.data))
            .catch(() => clearSession());
          return;
        }
        setUser(parseUserFromToken(token));
      } catch {
        clearSession();
      }
    }, [token]);

    const login = async (email, password) => {
      const res = await api.post("/auth/login", { email, password });
      return applyAuthResponse(res.data);
    };

    const register = async (data) => {
      const res = await api.post("/auth/register", data);
      return res.data;
    };

    const logout = async (redirectPath = "/login") => {
      try {
        await api.post("/auth/logout");
      } catch {
        // ignore logout API errors
      }
      clearSession();
      navigate(redirectPath);
    };

    const logoutAll = async (redirectPath = "/login") => {
      try {
        await api.post("/auth/logout-all");
      } catch {
        // ignore
      }
      clearSession();
      navigate(redirectPath);
    };

    const loginWithAccessToken = (accessToken) => {
      return applyAuthResponse({ accessToken });
    };

    return (
      <AuthContext.Provider
        value={{
          user,
          token,
          login,
          register,
          logout,
          logoutAll,
          clearSession,
          loginWithAccessToken,
          isAuthenticated: !!token,
        }}
      >
        {children}
      </AuthContext.Provider>
    );
  };

  export const useAuth = () => useContext(AuthContext);
