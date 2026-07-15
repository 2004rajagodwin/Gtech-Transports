import { useEffect, useState } from "react";

const BusForm = ({ bus, operators, onSave, onCancel }) => {
  const [form, setForm] = useState({
    busNumber: "",
    busType: "",
    totalSeats: 22,
    operatorId: "",
  });

  useEffect(() => {
    if (bus) {
      setForm({
        busNumber: bus.busNumber || "",
        busType: bus.busType || "",
        totalSeats: bus.totalSeats || 22,
        operatorId: bus.operatorId || "",
      });
    }
  }, [bus]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.name === "totalSeats"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

const handleSubmit = (e) => {
  e.preventDefault();

  onSave({
    ...form,
    operatorId: form.operatorId ? Number(form.operatorId) : null,
  });
};

  return (
    <div className="card shadow mb-4">
      <div className="card-header">
        <h5>{bus ? "Edit Bus" : "Add Bus"}</h5>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row">

            <div className="col-md-4 mb-3">
              <label className="form-label">Bus Number</label>

              <input
                type="text"
                className="form-control"
                name="busNumber"
                value={form.busNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Bus Type</label>

              <select
                className="form-select"
                name="busType"
                value={form.busType}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="AC Sleeper">AC Sleeper</option>
                <option value="Non AC Sleeper">Non AC Sleeper</option>
                <option value="Seater">Seater</option>
                <option value="Semi Sleeper">Semi Sleeper</option>
              </select>
            </div>

            <div className="col-md-2 mb-3">
              <label className="form-label">Seats</label>

              <input
                type="number"
                className="form-control"
                name="totalSeats"
                value={form.totalSeats}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-2 mb-3">
              <label className="form-label">Operator</label>

              <select
                className="form-select"
                name="operatorId"
                value={form.operatorId}
                onChange={handleChange}
              >
                <option value="">Not Assigned</option>

                {operators.map((op) => (
                  <option key={op.id} value={op.id}>
                    {op.name}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <button className="btn btn-success me-2" type="submit">
            Save
          </button>

          <button
            className="btn btn-secondary"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default BusForm;