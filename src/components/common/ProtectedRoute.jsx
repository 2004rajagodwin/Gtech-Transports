import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ProtectedRoute = ({ children, role }) => {

    const { user, isAuthenticated } = useAuth();

    // Not Logged In
    if (!isAuthenticated) {

        if (role === "ADMIN") {
            return <Navigate to="/admin/login" replace />;
        }

        if (role === "OPERATOR") {
            return <Navigate to="/operator/login" replace />;
        }

        return <Navigate to="/login" replace />;
    }

    // User Roles
    const roles =
        user?.roles?.map((r) =>
            typeof r === "string" ? r : r.name
        ) || [];

    // Check Role
    const hasRole =
        roles.includes(role) ||
        roles.includes(`ROLE_${role}`);

    if (!hasRole) {

        return (

            <div className="container mt-5 text-center">

                <h2 className="text-danger">
                    Access Denied
                </h2>

                <p>
                    You don't have permission to access this page.
                </p>

            </div>

        );

    }

    return children;
};

export default ProtectedRoute;