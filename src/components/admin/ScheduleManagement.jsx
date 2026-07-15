import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import ScheduleForm from "./ScheduleForm";

const ScheduleManagement = () => {

  const [schedules, setSchedules] = useState([]);
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);

  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadSchedules();
    loadBuses();
    loadRoutes();
  }, []);

  // ================= Load Schedules =================

  const loadSchedules = async () => {

    try {

      const res = await api.get("/operator/schedules");

      setSchedules(res.data);

    } catch (err) {

      console.error("Schedule Load Error :", err);

      alert("Failed to load schedules");

    }

  };

  // ================= Load Buses =================

  const loadBuses = async () => {

    try {

      const res = await api.get("/admin/buses");

      setBuses(res.data);

    } catch (err) {

      console.error("Bus Load Error :", err);

    }

  };

  // ================= Load Routes =================

  const loadRoutes = async () => {

    try {

      const res = await api.get("/admin/routes");

      setRoutes(res.data);

    } catch (err) {

      console.error("Route Load Error :", err);

    }

  };

  // ================= Save =================

  const saveSchedule = async (data) => {

    try {

      if (editing) {

        await api.put(`/operator/schedules/${editing.id}`, data);

        alert("Schedule Updated Successfully");

      } else {

        await api.post("/operator/schedules", data);

        alert("Schedule Added Successfully");

      }

      setEditing(null);

      setShowForm(false);

      loadSchedules();

    } catch (err) {

      console.error(err);

      alert(err.response?.data?.message || "Operation Failed");

    }

  };

  // ================= Delete =================

  const deleteSchedule = async (id) => {

    if (!window.confirm("Delete this Schedule?")) return;

    try {

      await api.delete(`/operator/schedules/${id}`);

      alert("Schedule Deleted Successfully");

      loadSchedules();

    } catch (err) {

      console.error(err);

      alert("Delete Failed");

    }

  };

  return (

    <div className="container-fluid">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h3>Schedule Management</h3>

        <button
          className="btn btn-primary"
          onClick={() => {
            setEditing(null);
            setShowForm(true);
          }}
        >
          + Add Schedule
        </button>

      </div>

      {showForm && (

        <ScheduleForm
          schedule={editing}
          buses={buses}
          routes={routes}
          onSave={saveSchedule}
          onCancel={() => {
            setEditing(null);
            setShowForm(false);
          }}
        />

      )}

      <div className="card shadow">

        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-bordered table-hover">

              <thead className="table-dark">

                <tr>

                  <th>ID</th>

                  <th>Bus</th>

                  <th>Route</th>

                  <th>Departure</th>

                  <th>Arrival</th>

                  <th>Fare</th>

                  <th>Status</th>

                  <th width="180">Action</th>

                </tr>

              </thead>

              <tbody>

                {schedules.length === 0 ? (

                  <tr>

                    <td
                      colSpan="8"
                      className="text-center"
                    >
                      No Schedules Found
                    </td>

                  </tr>

                ) : (

                  schedules.map((schedule) => (

                    <tr key={schedule.id}>

                      <td>{schedule.id}</td>

                      <td>{schedule.busNumber}</td>

                      <td>

                        {schedule.source} → {schedule.destination}

                      </td>

                      <td>{schedule.departureTime}</td>

                      <td>{schedule.arrivalTime}</td>

                      <td>₹ {schedule.fare}</td>

                      <td>

                        {schedule.active ? (

                          <span className="badge bg-success">

                            Active

                          </span>

                        ) : (

                          <span className="badge bg-danger">

                            Inactive

                          </span>

                        )}

                      </td>

                      <td>

                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => {
                            setEditing(schedule);
                            setShowForm(true);
                          }}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteSchedule(schedule.id)}
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  );

};

export default ScheduleManagement;