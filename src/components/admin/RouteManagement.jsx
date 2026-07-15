import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import RouteForm from "./RouteForm";

const RouteManagement = () => {
  const [routes, setRoutes] = useState([]);
  const [editingRoute, setEditingRoute] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadRoutes();
  }, []);

  const loadRoutes = async () => {
    try {
      const res = await api.get("/admin/routes");
      setRoutes(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load routes");
    }
  };

  const handleSave = async (formData) => {
    try {
      if (editingRoute) {
        await api.put(`/admin/routes/${editingRoute.id}`, formData);
        alert("Route Updated Successfully");
      } else {
        await api.post("/admin/routes", formData);
        alert("Route Added Successfully");
      }

      setShowForm(false);
      setEditingRoute(null);
      loadRoutes();

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Operation Failed");
    }
  };

  const handleDelete = async (id) => {

    if (!window.confirm("Delete this route?")) return;

    try {

      await api.delete(`/admin/routes/${id}`);

      alert("Route Deleted Successfully");

      loadRoutes();

    } catch (err) {

      console.error(err);

      alert("Delete Failed");

    }
  };

  return (
    <div className="container-fluid">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h3>Route Management</h3>

        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingRoute(null);
            setShowForm(true);
          }}
        >
          + Add Route
        </button>

      </div>

      {showForm && (

        <RouteForm
          route={editingRoute}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingRoute(null);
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

                  <th>Source</th>

                  <th>Destination</th>

                  <th>Distance</th>

                  <th>Duration</th>

                  <th width="180">Action</th>

                </tr>

              </thead>

              <tbody>

                {routes.length === 0 ? (

                  <tr>

                    <td colSpan="6" className="text-center">
                      No Routes Found
                    </td>

                  </tr>

                ) : (

                  routes.map((route) => (

                    <tr key={route.id}>

                      <td>{route.id}</td>

                      <td>{route.source}</td>

                      <td>{route.destination}</td>

                      <td>{route.distance} KM</td>

                      <td>{route.duration}</td>

                      <td>

                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => {
                            setEditingRoute(route);
                            setShowForm(true);
                          }}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(route.id)}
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

export default RouteManagement;