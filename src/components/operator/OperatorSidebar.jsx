import { NavLink } from "react-router-dom";

const OperatorSidebar = () => {

  return (

    <div className="operator-sidebar">

      <h4 className="text-center text-white mt-3 mb-4">
        Operator
      </h4>

      <NavLink
        to="/operator/dashboard"
        className="sidebar-link"
      >
        Dashboard
      </NavLink>

      <NavLink
        to="/operator/buses"
        className="sidebar-link"
      >
        My Buses
      </NavLink>

      <NavLink
        to="/operator/schedules"
        className="sidebar-link"
      >
        Schedules
      </NavLink>

      <NavLink
        to="/operator/passengers"
        className="sidebar-link"
      >
        Passengers
      </NavLink>

    </div>

  );

};

export default OperatorSidebar;