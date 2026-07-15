import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";

const PassengerList = () => {

  const [passengers, setPassengers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadPassengers();
  }, []);

  useEffect(() => {

    const keyword = search.toLowerCase();

    setFiltered(

      passengers.filter((p) =>

        p.passengerName?.toLowerCase().includes(keyword) ||

        p.phone?.toLowerCase().includes(keyword) ||

        p.busNumber?.toLowerCase().includes(keyword) ||

        p.source?.toLowerCase().includes(keyword) ||

        p.destination?.toLowerCase().includes(keyword)

      )

    );

  }, [search, passengers]);

  const loadPassengers = async () => {

    try {

      const res = await api.get("/booking/admin/bookings");

      setPassengers(res.data);

      setFiltered(res.data);

    } catch (err) {

      console.error(err);

      alert("Failed to load passengers");

    }

  };

  return (

    <div>

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>Passenger List</h2>

        <input
          type="text"
          className="form-control"
          placeholder="Search Passenger..."
          style={{ width: "300px" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="card">

        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-bordered table-hover">

              <thead className="table-success">

                <tr>

                  <th>#</th>

                  <th>Passenger</th>

                  <th>Phone</th>

                  <th>Bus</th>

                  <th>Route</th>

                  <th>Seats</th>

                  <th>Amount</th>

                  <th>Status</th>

                  <th>Booking Time</th>

                </tr>

              </thead>

              <tbody>

                {filtered.length === 0 ? (

                  <tr>

                    <td
                      colSpan="9"
                      className="text-center"
                    >
                      No passengers found
                    </td>

                  </tr>

                ) : (

                  filtered.map((item, index) => (

                    <tr key={item.bookingId}>

                      <td>{index + 1}</td>

                      <td>{item.passengerName}</td>

                      <td>{item.phone}</td>

                      <td>{item.busNumber}</td>

                      <td>

                        {item.source} → {item.destination}

                      </td>

                      <td>

                        {item.seats?.join(", ")}

                      </td>

                      <td>

                        ₹ {item.totalAmount}

                      </td>

                      <td>

                        <span
                          className={`badge ${
                            item.status === "CONFIRMED"
                              ? "bg-success"
                              : item.status === "CANCELLED"
                              ? "bg-danger"
                              : "bg-warning text-dark"
                          }`}
                        >
                          {item.status}
                        </span>

                      </td>

                      <td>

                        {item.bookingTime
                          ? new Date(
                              item.bookingTime
                            ).toLocaleString("en-IN")
                          : "-"}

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

export default PassengerList;