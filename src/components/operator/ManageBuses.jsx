import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";

const ManageBuses = () => {
  const [buses, setBuses] = useState([]);

  const [bus, setBus] = useState({
    busNumber: "",
    busType: "AC",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBuses();
  }, []);

  const loadBuses = async () => {
    try {
      const res = await api.get("/operator/my-buses");
      setBuses(res.data);
    } catch (err) {
      console.error(err);
      alert("Unable to load buses");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setBus({
      ...bus,
      [e.target.name]: e.target.value,
    });
  };

  const addBus = async (e) => {
    e.preventDefault();

    try {
      await api.post("/operator/buses", bus);

      alert("Bus Added Successfully");

      setBus({
        busNumber: "",
        busType: "AC",
      });

      loadBuses();
    } catch (err) {
      console.error(err);
      alert("Failed to add bus");
    }
  };

  const deleteBus = async (id) => {
    if (!window.confirm("Delete this bus?")) return;

    try {
      await api.delete(`/operator/buses/${id}`);

      loadBuses();

      alert("Deleted Successfully");
    } catch (err) {
      console.error(err);
      alert("Delete Failed");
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

      <h2 className="mb-4">
        Manage Buses
      </h2>

      <div className="card mb-4">

        <div className="card-header">

          <strong>Add New Bus</strong>

        </div>

        <div className="card-body">

          <form onSubmit={addBus}>

            <div className="row">

              <div className="col-md-5">

                <input
                  className="form-control"
                  placeholder="Bus Number"
                  name="busNumber"
                  value={bus.busNumber}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="col-md-4">

                <select
                  className="form-select"
                  name="busType"
                  value={bus.busType}
                  onChange={handleChange}
                >
                  <option>AC</option>
                  <option>NON_AC</option>
                  <option>SLEEPER</option>
                  <option>SEMI_SLEEPER</option>
                </select>

              </div>

              <div className="col-md-3">

                <button className="btn btn-success w-100">

                  Add Bus

                </button>

              </div>

            </div>

          </form>

        </div>

      </div>

      <div className="card">

        <div className="card-header">

          <strong>My Buses</strong>

        </div>

        <div className="card-body">

          <table className="table table-bordered">

            <thead className="table-success">

              <tr>

                <th>ID</th>

                <th>Bus Number</th>

                <th>Bus Type</th>

                <th>Total Seats</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {buses.length === 0 ? (

                <tr>

                  <td colSpan="5" className="text-center">

                    No buses found

                  </td>

                </tr>

              ) : (

                buses.map((b) => (

                  <tr key={b.id}>

                    <td>{b.id}</td>

                    <td>{b.busNumber}</td>

                    <td>{b.busType}</td>

                    <td>{b.totalSeats}</td>

                    <td>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteBus(b.id)}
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
  );
};

export default ManageBuses;