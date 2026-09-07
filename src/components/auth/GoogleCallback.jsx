import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const GoogleCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { loginWithAccessToken, clearSession } = useAuth();

useEffect(() => {
    const accessToken = searchParams.get("accessToken");
    const error = searchParams.get("error");

    if (error) {
      clearSession();
      navigate("/login?error=google");
      return;
    }

    if (!accessToken) {
      clearSession();
      navigate("/login");
      return;
    }

    try {
      const currentUser = loginWithAccessToken(accessToken);
      const roles = currentUser.roles || [];
      if (!roles.includes("ROLE_CUSTOMER")) {
        clearSession();
        navigate("/login?error=invalid_role");
        return;
      }
      navigate("/search");
    } catch {
      clearSession();
      navigate("/login?error=google");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container mt-5 text-center">
      <div className="spinner-border text-primary" role="status" />
      <p className="mt-3">Completing Google sign-in...</p>
    </div>
  );
};

export default GoogleCallback;
