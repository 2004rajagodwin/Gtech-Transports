import { NavLink } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <div className="admin-sidebar">

      <NavLink to="/admin/dashboard">
        Dashboard
      </NavLink>

      <NavLink to="/admin/users">
        Users
      </NavLink>

      <NavLink to="/admin/create-operator">
        Create Operator
      </NavLink>

      <NavLink to="/admin/buses">
        Bus Management
      </NavLink>

      <NavLink to="/admin/routes">
        Route Management
      </NavLink>

      <NavLink to="/admin/schedules">
        Schedule Management
      </NavLink>


<NavLink to="/admin/boarding-points">
  Boarding Points
</NavLink>

<NavLink to="/admin/dropping-points">
  Dropping Points
</NavLink>

      <NavLink to="/admin/passengers">
  Passenger List
</NavLink>

      <NavLink to="/admin/coupons">Coupons</NavLink>
      <NavLink to="/admin/refunds">Refunds</NavLink>
      <NavLink to="/admin/payments">Payments</NavLink>

      <NavLink to="/admin/reports">
        Reports
      </NavLink>

    </div>
  );
};

export default AdminSidebar;