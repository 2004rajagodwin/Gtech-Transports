import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import BoardingForm from "./BoardingForm";

const BoardingManagement = () => {
  const [boardingPoints, setBoardingPoints] = useState([]);
  const [routes, setRoutes] = useState([]);

  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadBoardingPoints();   
    loadRoutes();
  }, []);

  // ============================
  // Load Boarding Points
  // ============================

  const loadBoardingPoints = async () => {
    try {
      const res = await api.get("/admin/boarding-points");

      setBoardingPoints(res.data);
    } catch (err) {
      console.error(err);

      alert("Failed to load Boarding Points");
    }
  };

  // ============================
  // Load Routes
  // ============================

  const loadRoutes = async () => {
    try {
      const res = await api.get("/admin/routes");

      setRoutes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // ============================
  // Save
  // ============================

  const saveBoardingPoint = async (form) => {
    try {
      if (editing) {
        await api.put(`/admin/boarding-points/${editing.id}`, form);

        alert("Boarding Point Updated");
      } else {
        await api.post("/admin/boarding-points", form);

        alert("Boarding Point Added");
      }

      setEditing(null);

      setShowForm(false);

      loadBoardingPoints();
    } catch (err) {
      console.error(err);

      alert(err.response?.data?.message || "Operation Failed");
    }
  };

  // ============================
  // Delete
  // ============================

  const deleteBoardingPoint = async (id) => {
    if (!window.confirm("Delete Boarding Point?")) return;

    try {
      await api.delete(`/admin/boarding-points/${id}`);

      alert("Deleted Successfully");

      loadBoardingPoints();
    } catch (err) {
      console.error(err);

      alert("Delete Failed");
    }
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Boarding Point Management</h3>

        <button
          className="btn btn-primary"
          onClick={() => {
            setEditing(null);

            setShowForm(true);
          }}
        >
          + Add Boarding Point
        </button>
      </div>

      {showForm && (
        <BoardingForm
          boardingPoint={editing}
          routes={routes}
          onSave={saveBoardingPoint}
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

                  <th>Boarding Point</th>

                  <th>Pickup Time</th>

                  <th>Order</th>

                  <th width="180">Action</th>
                </tr>
              </thead>

              <tbody>
                {boardingPoints.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No Boarding Points Found
                    </td>
                  </tr>
                ) : (
                  boardingPoints.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>

                  <td>{item.routeName}</td>

                      <td>{item.pointName}</td>

                      <td>{item.pickupTime}</td>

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
                          onClick={() => deleteBoardingPoint(item.id)}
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

export default BoardingManagement;
