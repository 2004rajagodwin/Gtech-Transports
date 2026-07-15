import { useAuth } from "../../context/AuthContext";

const OperatorNavbar = () => {

  const { user, logout } = useAuth();

  return (

    <nav className="navbar navbar-dark bg-success operator-navbar">

      <div className="container-fluid">

        <h4 className="text-white mb-0">
          GT Travels Operator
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

      </div>

    </nav>

  );

};

export default OperatorNavbar;