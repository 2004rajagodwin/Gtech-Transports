import { useEffect, useState } from "react";

const BoardingForm = ({
  boardingPoint,
  routes,
  onSave,
  onCancel,
}) => {

  const [form, setForm] = useState({
    routeId: "",
    pointName: "",
    pickupTime: "",
    sequenceNo: 1,
  });

  useEffect(() => {

    if (boardingPoint) {

      setForm({
        routeId: boardingPoint.routeId || "",
        pointName: boardingPoint.pointName || "",
        pickupTime: boardingPoint.pickupTime || "",
        sequenceNo: boardingPoint.sequenceNo || 1,
      });

    }

  }, [boardingPoint]);

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.name === "routeId" ||
        e.target.name === "sequenceNo"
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

        <h5>

          {boardingPoint
            ? "Edit Boarding Point"
            : "Add Boarding Point"}

        </h5>

      </div>

      <div className="card-body">

        <form onSubmit={handleSubmit}>

          <div className="row">

            {/* Route */}

            <div className="col-md-6 mb-3">

              <label className="form-label">

                Route

              </label>

              <select
                className="form-select"
                name="routeId"
                value={form.routeId}
                onChange={handleChange}
                required
              >

                <option value="">

                  Select Route

                </option>

                {routes.map((route) => (

                  <option
                    key={route.id}
                    value={route.id}
                  >

                    {route.source} → {route.destination}

                  </option>

                ))}

              </select>

            </div>

            {/* Boarding Point */}

            <div className="col-md-6 mb-3">

              <label className="form-label">

                Boarding Point

              </label>

              <input
                type="text"
                className="form-control"
                name="pointName"
                value={form.pointName}
                onChange={handleChange}
                placeholder="Omni Bus Stand"
                required
              />

            </div>

            {/* Pickup Time */}

            <div className="col-md-6 mb-3">

              <label className="form-label">

                Pickup Time

              </label>

              <input
                type="time"
                className="form-control"
                name="pickupTime"
                value={form.pickupTime}
                onChange={handleChange}
                required
              />

            </div>

            {/* Sequence */}

            <div className="col-md-6 mb-3">

              <label className="form-label">

                Sequence

              </label>

              <input
                type="number"
                className="form-control"
                name="sequenceNo"
                value={form.sequenceNo}
                onChange={handleChange}
                min="1"
                required
              />

            </div>

          </div>

          <button
            className="btn btn-success me-2"
            type="submit"
          >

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

export default BoardingForm;