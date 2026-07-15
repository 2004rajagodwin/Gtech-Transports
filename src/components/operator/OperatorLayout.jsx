import OperatorNavbar from "./OperatorNavbar";
import OperatorSidebar from "./OperatorSidebar";
import "./operator.css";

const OperatorLayout = ({ children }) => {
  return (
    <>
      <OperatorNavbar />

      <div className="operator-wrapper">

        <OperatorSidebar />

        <div className="operator-content">
          {children}
        </div>

      </div>
    </>
  );
};

export default OperatorLayout;