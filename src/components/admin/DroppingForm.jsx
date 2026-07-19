import { useEffect, useState } from "react";

const DroppingForm = ({ droppingPoint, routes, onSave, onCancel }) => {
  const [form, setForm] = useState({
    routeId: "",
    pointName: "",
    dropTime: "",
    sequenceNo: 1,
  });

  useEffect(() => {
    if (droppingPoint) {
      setForm({
        routeId: droppingPoint.routeId || "",
        pointName: droppingPoint.pointName || "",
        dropTime: droppingPoint.dropTime || "",
        sequenceNo: droppingPoint.sequenceNo || 1,
      });
    }
  }, [droppingPoint]);

  const handleChange = (e) => {
    setForm({
      ...form,

      [e.target.name]:
        e.target.name === "routeId" || e.target.name === "sequenceNo"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave(form);
  };

  return (
    <div className="card shadow mb-4">
      <div className="card-header">
        <h5>{droppingPoint ? "Edit Dropping Point" : "Add Dropping Point"}</h5>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-3 mb-3">
              <label className="form-label">Route</label>

              <select
                className="form-select"
                name="routeId"
                value={form.routeId}
                onChange={handleChange}
                required
              >
                <option value="">Select Route</option>

                {routes.map((route) => (
                  <option key={route.id} value={route.id}>
                    {route.source} → {route.destination}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Dropping Point</label>

              <input
                type="text"
                className="form-control"
                name="pointName"
                value={form.pointName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-3 mb-3">
              <label className="form-label">Drop Time</label>

              <input
                type="time"
                className="form-control"
                name="dropTime"
                value={form.dropTime}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-2 mb-3">
              <label className="form-label">Order</label>

              <input
                type="number"
                className="form-control"
                name="sequenceNo"
                value={form.sequenceNo}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button className="btn btn-success me-2">Save</button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default DroppingForm;
