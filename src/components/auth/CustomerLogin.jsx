import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axiosConfig";

const getOAuthBaseUrl = () =>
  (import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api").replace(
    /\/api\/?$/,
    ""
  );

const CustomerLogin = () => {
  const { login, clearSession } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showResend, setShowResend] = useState(false);
  const [resendMessage, setResendMessage] = useState("");

  const resumeBooking = (returnState) => {
    if (returnState?.scheduleId) {
      navigate(`/select-seats/${returnState.scheduleId}`, {
        state: {
          seatIds: returnState.seatIds,
          boardingPointId: returnState.boardingPointId,
          droppingPointId: returnState.droppingPointId,
          fromLogin: true,
        },
      });
      return;
    }
    navigate("/search");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setShowResend(false);

    try {
      setLoading(true);
      const user = await login(email, password);

      const roles =
        user.roles?.map((r) => (typeof r === "string" ? r : r.name)) || [];

      if (!roles.includes("ROLE_CUSTOMER")) {
        clearSession();
        setError("Only customer accounts can log in here.");
        return;
      }

      resumeBooking(location.state);
    } catch (err) {
      clearSession();
      const code = err.response?.data?.data?.code;
      if (code === "EMAIL_NOT_VERIFIED") {
        setError("Please verify your email before logging in.");
        setShowResend(true);
      } else {
        setError(
          err.response?.data?.message ||
            err.message ||
            "Invalid email or password"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      const res = await api.post("/auth/resend-verification", { email });
      setResendMessage(res.data.message);
    } catch {
      setResendMessage("If the account exists, a verification email has been sent.");
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `${getOAuthBaseUrl()}/oauth2/authorization/google`;
  };

  return (
    <div className="container">
      <div className="row justify-content-center mt-5">
        <div className="col-md-5">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h3 className="text-center mb-0">Customer Login</h3>
            </div>

            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}
              {resendMessage && <div className="alert alert-info">{resendMessage}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? "Logging in..." : "Customer Login"}
                </button>
              </form>

              {showResend && (
                <button
                  type="button"
                  className="btn btn-link w-100 mt-2"
                  onClick={handleResend}
                >
                  Resend verification email
                </button>
              )}

              <div className="text-center mt-3">
                <button
                  type="button"
                  className="btn btn-outline-danger w-100"
                  onClick={handleGoogleLogin}
                >
                  Continue with Google
                </button>
              </div>

              <div className="text-center mt-3">
                <Link to="/register">Register</Link>
                {" | "}
                <Link to="/forgot-password">Forgot Password</Link>
              </div>

              <hr />

              <div className="text-center">
                <Link to="/admin/login">Admin Login</Link>
                {" | "}
                <Link to="/operator/login">Operator Login</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerLogin;
