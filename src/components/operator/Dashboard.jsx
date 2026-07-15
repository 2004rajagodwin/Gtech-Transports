import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";

const Dashboard = () => {

  const [stats, setStats] = useState({
    totalBuses: 0,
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

      const res = await api.get("/operator/dashboard");

      setStats(res.data);

    } catch (err) {

      console.error(err);

      alert("Failed to load dashboard");

    } finally {

      setLoading(false);

    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-success"></div>
      </div>
    );
  }

  return (

    <div>

      <h2 className="mb-4 fw-bold">
        Operator Dashboard
      </h2>

      <div className="row g-4">

        <div className="col-md-3">

          <div className="card bg-primary text-white">

            <div className="card-body">

              <h5>Total Buses</h5>

              <h2>{stats.totalBuses}</h2>

            </div>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card bg-success text-white">

            <div className="card-body">

              <h5>Total Schedules</h5>

              <h2>{stats.totalSchedules}</h2>

            </div>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card bg-warning text-dark">

            <div className="card-body">

              <h5>Total Bookings</h5>

              <h2>{stats.totalBookings}</h2>

            </div>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card bg-danger text-white">

            <div className="card-body">

              <h5>Total Revenue</h5>

              <h2>₹ {stats.totalRevenue}</h2>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
};

export default Dashboard;