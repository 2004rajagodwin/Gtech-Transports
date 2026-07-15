import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {

  const { user, isAuthenticated, logout } = useAuth();

  const roles =
    user?.roles?.map((r) =>
      typeof r === "string" ? r : r.name
    ) || [];

  const isCustomer = roles.includes("ROLE_CUSTOMER");
  const isAdmin = roles.includes("ROLE_ADMIN");
  const isOperator = roles.includes("ROLE_OPERATOR");

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">

      <div className="container">

        <Link className="navbar-brand" to="/">
          GT Travels
        </Link>

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >

          <ul className="navbar-nav ms-auto">

            {/* Not Logged In */}

            {!isAuthenticated && (
              <>

                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/login"
                  >
                    Customer Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/register"
                  >
                    Register
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/admin/login"
                  >
                    Admin Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/operator/login"
                  >
                    Operator Login
                  </Link>
                </li>

              </>
            )}

            {/* Customer */}

            {isAuthenticated && isCustomer && (
              <>

                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/search"
                  >
                    Search Bus
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/my-bookings"
                  >
                    My Bookings
                  </Link>
                </li>

                <li className="nav-item">
                  <span className="nav-link">
                    👤 {user.email}
                  </span>
                </li>

                <li className="nav-item">
                  <button
                    className="btn btn-light btn-sm mt-1"
                    onClick={logout}
                  >
                    Logout
                  </button>
                </li>

              </>
            )}

            {/* Admin */}

            {isAuthenticated && isAdmin && (
              <>

                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/admin/dashboard"
                  >
                    Dashboard
                  </Link>
                </li>

                <li className="nav-item">
                  <span className="nav-link">
                    👨‍💼 {user.email}
                  </span>
                </li>

                <li className="nav-item">
                  <button
                    className="btn btn-warning btn-sm mt-1"
                    onClick={logout}
                  >
                    Logout
                  </button>
                </li>

              </>
            )}

            {/* Operator */}

            {isAuthenticated && isOperator && (
              <>

                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/operator/dashboard"
                  >
                    Dashboard
                  </Link>
                </li>

                <li className="nav-item">
                  <span className="nav-link">
                    🚌 {user.email}
                  </span>
                </li>

                <li className="nav-item">
                  <button
                    className="btn btn-success btn-sm mt-1"
                    onClick={logout}
                  >
                    Logout
                  </button>
                </li>

              </>
            )}

          </ul>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;