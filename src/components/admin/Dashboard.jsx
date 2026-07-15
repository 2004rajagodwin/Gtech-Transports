import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import LoadingSpinner from "../common/LoadingSpinner";

const Dashboard = () => {
  const [dashboard, setDashboard] = useState({
    totalUsers: 0,
    totalCustomers: 0,
    totalOperators: 0,
    totalBuses: 0,
    totalRoutes: 0,
    totalSchedules: 0,
    totalBookings: 0,
    totalRevenue: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await api.get("/admin/dashboard");
      setDashboard(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Admin Dashboard</h2>
      </div>

      <div className="row g-4">

        <div className="col-lg-3 col-md-6">
          <div className="card shadow border-0 bg-primary text-white">
            <div className="card-body">
              <h6>Total Users</h6>
              <h2>{dashboard.totalUsers}</h2>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card shadow border-0 bg-success text-white">
            <div className="card-body">
              <h6>Customers</h6>
              <h2>{dashboard.totalCustomers}</h2>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card shadow border-0 bg-warning text-dark">
            <div className="card-body">
              <h6>Operators</h6>
              <h2>{dashboard.totalOperators}</h2>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card shadow border-0 bg-danger text-white">
            <div className="card-body">
              <h6>Total Buses</h6>
              <h2>{dashboard.totalBuses}</h2>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card shadow border-0 bg-info text-white">
            <div className="card-body">
              <h6>Total Routes</h6>
              <h2>{dashboard.totalRoutes}</h2>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card shadow border-0 bg-secondary text-white">
            <div className="card-body">
              <h6>Total Schedules</h6>
              <h2>{dashboard.totalSchedules}</h2>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card shadow border-0 bg-dark text-white">
            <div className="card-body">
              <h6>Total Bookings</h6>
              <h2>{dashboard.totalBookings}</h2>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="card shadow border-0 bg-success text-white">
            <div className="card-body">
              <h6>Total Revenue</h6>
              <h2>₹{dashboard.totalRevenue}</h2>
            </div>
          </div>
        </div>

      </div>

      <div className="card shadow mt-5">
        <div className="card-header">
          <h5>System Summary</h5>
        </div>

        <div className="card-body">

          <table className="table table-bordered">

            <tbody>

              <tr>
                <th>Total Users</th>
                <td>{dashboard.totalUsers}</td>
              </tr>

              <tr>
                <th>Total Customers</th>
                <td>{dashboard.totalCustomers}</td>
              </tr>

              <tr>
                <th>Total Operators</th>
                <td>{dashboard.totalOperators}</td>
              </tr>

              <tr>
                <th>Total Buses</th>
                <td>{dashboard.totalBuses}</td>
              </tr>

              <tr>
                <th>Total Routes</th>
                <td>{dashboard.totalRoutes}</td>
              </tr>

              <tr>
                <th>Total Schedules</th>
                <td>{dashboard.totalSchedules}</td>
              </tr>

              <tr>
                <th>Total Bookings</th>
                <td>{dashboard.totalBookings}</td>
              </tr>

              <tr>
                <th>Total Revenue</th>
                <td>₹{dashboard.totalRevenue}</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;