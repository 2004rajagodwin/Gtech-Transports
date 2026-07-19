import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import DroppingForm from "./DroppingForm";

const DroppingManagement = () => {
  const [droppingPoints, setDroppingPoints] = useState([]);
  const [routes, setRoutes] = useState([]);

  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadDroppingPoints();
    loadRoutes();
  }, []);

  const loadDroppingPoints = async () => {
    try {
      const res = await api.get("/admin/dropping-points");

      setDroppingPoints(res.data);
    } catch (err) {
      console.error(err);

      alert("Failed to load Dropping Points");
    }
  };

  const loadRoutes = async () => {
    try {
      const res = await api.get("/admin/routes");

      setRoutes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const saveDroppingPoint = async (form) => {
    try {
      if (editing) {
        await api.put(`/admin/dropping-points/${editing.id}`, form);

        alert("Dropping Point Updated");
      } else {
        await api.post("/admin/dropping-points", form);

        alert("Dropping Point Added");
      }

      setEditing(null);

      setShowForm(false);

      loadDroppingPoints();
    } catch (err) {
      console.error(err);

      alert(err.response?.data?.message || "Operation Failed");
    }
  };

  const deleteDroppingPoint = async (id) => {
    if (!window.confirm("Delete Dropping Point?")) return;

    try {
      await api.delete(`/admin/dropping-points/${id}`);

      alert("Deleted Successfully");

      loadDroppingPoints();
    } catch (err) {
      console.error(err);

      alert("Delete Failed");
    }
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Dropping Point Management</h3>

        <button
          className="btn btn-primary"
          onClick={() => {
            setEditing(null);

            setShowForm(true);
          }}
        >
          + Add Dropping Point
        </button>
      </div>

      {showForm && (
        <DroppingForm
          droppingPoint={editing}
          routes={routes}
          onSave={saveDroppingPoint}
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

                  <th>Route</th>

                  <th>Dropping Point</th>

                  <th>Drop Time</th>

                  <th>Order</th>

                  <th width="180">Action</th>
                </tr>
              </thead>

              <tbody>
                {droppingPoints.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No Dropping Points Found
                    </td>
                  </tr>
                ) : (
                  droppingPoints.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>

               <td>{item.routeName}</td>

                      <td>{item.pointName}</td>

                      <td>{item.dropTime}</td>

                      <td>{item.sequenceNo}</td>

                      <td>
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => {
                            setEditing(item);

                            setShowForm(true);
                          }}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteDroppingPoint(item.id)}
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

export default DroppingManagement;
