import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";
import "./admin.css";

const AdminLayout = ({ children }) => {

  return (

    <>

      <AdminNavbar />

      <div className="admin-wrapper">

        <AdminSidebar />

        <div className="admin-content">

          {children}

        </div>

      </div>

    </>

  );

};

export default AdminLayout;