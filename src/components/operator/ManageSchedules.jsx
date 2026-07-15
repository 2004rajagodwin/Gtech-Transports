import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";

const ManageSchedules = () => {

  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [schedules, setSchedules] = useState([]);

  const [form, setForm] = useState({
    busId: "",
    routeId: "",
    departureTime: "",
    arrivalTime: "",
    fare: ""
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {

    try {
const [busRes, routeRes, scheduleRes] = await Promise.all([
    api.get("/operator/my-buses"),
    api.get("/routes"),
    api.get("/operator/schedules")
]);

      setBuses(busRes.data);

      setRoutes(routeRes.data);

      setSchedules(scheduleRes.data);

    } catch (err) {

      console.error(err);

      alert("Unable to load schedules");

    }

  };

  const handleChange = (e) => {

    setForm({

      ...form,

      [e.target.name]: e.target.value

    });

  };

  const saveSchedule = async (e) => {

    e.preventDefault();

    try {

      await api.post("/operator/schedules", form);

      alert("Schedule Added");

      setForm({

        busId: "",

        routeId: "",

        departureTime: "",

        arrivalTime: "",

        fare: ""

      });

      loadData();

    } catch (err) {

      console.error(err);

      alert("Failed");

    }

  };

  const deleteSchedule = async (id) => {

    if (!window.confirm("Delete Schedule?")) return;

    try {

      await api.delete(`/operator/schedules/${id}`);

      loadData();

    } catch (err) {

      console.error(err);

    }

  };

  return (

    <div>

      <h2 className="mb-4">

        Manage Schedules

      </h2>

      <div className="card mb-4">

        <div className="card-header">

          Add Schedule

        </div>

        <div className="card-body">

          <form onSubmit={saveSchedule}>

            <div className="row g-3">

              <div className="col-md-4">

                <label>Bus</label>

                <select
                  className="form-select"
                  name="busId"
                  value={form.busId}
                  onChange={handleChange}
                  required
                >

                  <option value="">Select Bus</option>

                  {buses.map(bus => (

                    <option
                      key={bus.id}
                      value={bus.id}
                    >
                      {bus.busNumber}
                    </option>

                  ))}

                </select>

              </div>

              <div className="col-md-4">

                <label>Route</label>

                <select
                  className="form-select"
                  name="routeId"
                  value={form.routeId}
                  onChange={handleChange}
                  required
                >

                  <option value="">Select Route</option>

                  {routes.map(route => (

                    <option
                      key={route.id}
                      value={route.id}
                    >
                      {route.source} → {route.destination}
                    </option>

                  ))}

                </select>

              </div>

              <div className="col-md-4">

                <label>Fare</label>

                <input
                  className="form-control"
                  type="number"
                  name="fare"
                  value={form.fare}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="col-md-6">

                <label>Departure Time</label>

                <input
                  className="form-control"
                  type="datetime-local"
                  name="departureTime"
                  value={form.departureTime}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="col-md-6">

                <label>Arrival Time</label>

                <input
                  className="form-control"
                  type="datetime-local"
                  name="arrivalTime"
                  value={form.arrivalTime}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="col-md-12">

                <button className="btn btn-success">

                  Save Schedule

                </button>

              </div>

            </div>

          </form>

        </div>

      </div>

      <div className="card">

        <div className="card-header">

          Schedule List

        </div>

        <div className="card-body">

          <table className="table table-bordered table-hover">

            <thead className="table-success">

              <tr>

                <th>ID</th>

                <th>Bus</th>

                <th>Route</th>

                <th>Departure</th>

                <th>Arrival</th>

                <th>Fare</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {schedules.map(schedule => (

                <tr key={schedule.id}>

                  <td>{schedule.id}</td>

                  <td>{schedule.busNumber}</td>

                  <td>

                    {schedule.source} → {schedule.destination}

                  </td>

                  <td>{schedule.departureTime}</td>

                  <td>{schedule.arrivalTime}</td>

                  <td>₹{schedule.fare}</td>

                  <td>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        deleteSchedule(schedule.id)
                      }
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

};

export default ManageSchedules;