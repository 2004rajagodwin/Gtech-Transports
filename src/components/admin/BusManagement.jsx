import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import BusForm from "./BusForm";

const BusManagement = () => {
  const [buses, setBuses] = useState([]);
  const [operators, setOperators] = useState([]);
  const [editingBus, setEditingBus] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadBuses();
    loadOperators();
  }, []);

  const loadBuses = async () => {
    try {
      const res = await api.get("/admin/buses");
      setBuses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadOperators = async () => {
    try {
      const res = await api.get("/admin/users");

      const ops = res.data.filter((u) =>
        u.roles.some((r) => r.name === "ROLE_OPERATOR")
      );

      setOperators(ops);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async (data) => {
    try {
      if (editingBus) {
        await api.put(`/admin/buses/${editingBus.id}`, data);
        alert("Bus Updated Successfully");
      } else {
        await api.post("/admin/buses", data);
        alert("Bus Added Successfully");
      }

      setEditingBus(null);
      setShowForm(false);
      loadBuses();
    } catch (err) {
      console.error(err);
      alert("Operation Failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this bus?")) return;

    try {
      await api.delete(`/admin/buses/${id}`);

      alert("Bus Deleted");

      loadBuses();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container-fluid">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Bus Management</h3>

        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingBus(null);
            setShowForm(true);
          }}
        >
          Add Bus
        </button>
      </div>

      {showForm && (
        <BusForm
          bus={editingBus}
          operators={operators}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingBus(null);
          }}
        />
      )}

      <div className="card shadow">
        <div className="card-body">

          <table className="table table-bordered table-hover">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Bus Number</th>
                <th>Bus Type</th>
                <th>Seats</th>
                <th>Operator</th>
                <th width="170">Action</th>
              </tr>
            </thead>

            <tbody>

              {buses.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">
                    No Buses Found
                  </td>
                </tr>
              ) : (
                buses.map((bus) => (
                  <tr key={bus.id}>
                    <td>{bus.id}</td>
                    <td>{bus.busNumber}</td>
                    <td>{bus.busType}</td>
                    <td>{bus.totalSeats}</td>
                    <td>{bus.operatorName}</td>

                    <td>

                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => {
                          setEditingBus(bus);
                          setShowForm(true);
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(bus.id)}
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

export default BusManagement;