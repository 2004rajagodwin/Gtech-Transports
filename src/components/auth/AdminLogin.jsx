import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const AdminLogin = () => {

  const { login } = useAuth();

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    try {

      setLoading(true);

      const user = await login(email, password);

      const roles =
        user.roles?.map((r) =>
          typeof r === "string" ? r : r.name
        ) || [];

      if (!roles.includes("ROLE_ADMIN")) {

        alert("Only Admin Login Allowed");

        return;

      }

      navigate("/admin/dashboard");

    } catch (err) {

      console.error(err);

      setError(
        err.response?.data?.message ||
        "Invalid Email or Password"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="container">

      <div className="row justify-content-center mt-5">

        <div className="col-md-5">

          <div className="card shadow">

            <div className="card-header bg-dark text-white">

              <h3 className="text-center mb-0">

                Admin Login

              </h3>

            </div>

            <div className="card-body">

              {error && (

                <div className="alert alert-danger">

                  {error}

                </div>

              )}

              <form onSubmit={handleSubmit}>

                <div className="mb-3">

                  <label className="form-label">

                    Email

                  </label>

                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                </div>

                <div className="mb-4">

                  <label className="form-label">

                    Password

                  </label>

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
                  className="btn btn-dark w-100"
                  disabled={loading}
                >

                  {loading
                    ? "Logging in..."
                    : "Admin Login"}

                </button>

              </form>

              <hr />

              <div className="text-center">

                <Link to="/login">

                  Customer Login

                </Link>

                {" | "}

                <Link to="/operator/login">

                  Operator Login

                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

};

export default AdminLogin;