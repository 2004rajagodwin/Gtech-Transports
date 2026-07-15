import { useEffect, useState } from "react";

const RouteForm = ({ route, onSave, onCancel }) => {

  const [form, setForm] = useState({
    source: "",
    destination: "",
    distance: "",
    duration: ""
  });

  useEffect(() => {

    if (route) {

      setForm({
        source: route.source || "",
        destination: route.destination || "",
        distance: route.distance || "",
        duration: route.duration || ""
      });

    }

  }, [route]);

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    onSave(form);

  };

  return (

    <div className="card shadow mb-4">

      <div className="card-header">

        <h5>{route ? "Edit Route" : "Add Route"}</h5>

      </div>

      <div className="card-body">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">

              <label>Source</label>

              <input
                type="text"
                name="source"
                className="form-control"
                value={form.source}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <label>Destination</label>

              <input
                type="text"
                name="destination"
                className="form-control"
                value={form.destination}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <label>Distance (KM)</label>

              <input
                type="number"
                name="distance"
                className="form-control"
                value={form.distance}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <label>Duration</label>

              <input
                type="text"
                name="duration"
                className="form-control"
                value={form.duration}
                onChange={handleChange}
                required
              />

            </div>

          </div>

          <button className="btn btn-success me-2">
            Save
          </button>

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

export default RouteForm;