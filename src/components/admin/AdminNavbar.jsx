import { useAuth } from "../../context/AuthContext";

const AdminNavbar = () => {

  const { user, logout } = useAuth();

  return (

    <nav className="navbar navbar-dark bg-primary px-4 admin-navbar">

      <h4 className="text-white mb-0">

        GT Travels Admin

      </h4>

      <div className="d-flex align-items-center">

        <span className="text-white me-3">

          {user?.email}

        </span>

        <button
          className="btn btn-light btn-sm"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </nav>

  );

};

export default AdminNavbar;