  import { useEffect, useState } from "react";

  const ScheduleForm = ({
    schedule,
    buses,
    routes,
    onSave,
    onCancel,
  }) => {

    const [form, setForm] = useState({
      busId: "",
      routeId: "",
      departureTime: "",
      arrivalTime: "",
      fare: "",
      active: true,
    });

    useEffect(() => {

      if (schedule) {

        setForm({
          busId: schedule.bus?.id,
          routeId: schedule.route?.id,
          departureTime: schedule.departureTime?.slice(0, 16),
          arrivalTime: schedule.arrivalTime?.slice(0, 16),
          fare: schedule.fare,
          active: schedule.active,
        });

      }

    }, [schedule]);

    const handleChange = (e) => {

      const { name, value, type, checked } = e.target;

      setForm({
        ...form,
        [name]: type === "checkbox" ? checked : value,
      });

    };

    const submit = (e) => {

      e.preventDefault();

      onSave(form);

    };

    return (

      <div className="card mb-4">

        <div className="card-body">

          <form onSubmit={submit}>

            <div className="row">

              <div className="col-md-6 mb-3">

                <label>Bus</label>

                <select
                  className="form-select"
                  name="busId"
                  value={form.busId}
                  onChange={handleChange}
                >

                  <option value="">Select</option>

                  {buses.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.busNumber}
                    </option>
                  ))}

                </select>

              </div>

              <div className="col-md-6 mb-3">

                <label>Route</label>

                <select
                  className="form-select"
                  name="routeId"
                  value={form.routeId}
                  onChange={handleChange}
                >

                  <option value="">Select</option>

                  {routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.source} → {r.destination}
                    </option>
                  ))}

                </select>

              </div>

              <div className="col-md-6 mb-3">

                <label>Departure</label>

                <input
                  type="datetime-local"
                  className="form-control"
                  name="departureTime"
                  value={form.departureTime}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label>Arrival</label>

                <input
                  type="datetime-local"
                  className="form-control"
                  name="arrivalTime"
                  value={form.arrivalTime}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6">

                <label>Fare</label>

                <input
                  type="number"
                  className="form-control"
                  name="fare"
                  value={form.fare}
                  onChange={handleChange}
                />

              </div>

            </div>

            <button className="btn btn-success mt-3">
              Save
            </button>

            <button
              type="button"
              className="btn btn-secondary mt-3 ms-2"
              onClick={onCancel}
            >
              Cancel
            </button>

          </form>

        </div>

      </div>

    );

  };

  export default ScheduleForm;