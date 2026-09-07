import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";

const STATUS_OPTIONS = ["", "CONFIRMED", "PAYMENT_PENDING", "PENDING", "CANCELLED", "FAILED"];

const PassengerList = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const [pnr, setPnr] = useState("");
  const [reference, setReference] = useState("");
  const [status, setStatus] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    loadBookings();
  }, [page, bookingDate, status]);

  const loadBookings = async () => {
    setLoading(true);
    try {
      const res = await api.get("/booking/admin/bookings", {
        params: {
          pnr: pnr || undefined,
          reference: reference || undefined,
          status: status || undefined,
          date: bookingDate || undefined,
          page,
          size: 20,
        },
      });
      setBookings(res.data.content || []);
      setTotalPages(res.data.totalPages || 0);
    } catch (err) {
      console.error(err);
      alert("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(0);
    loadBookings();
  };

  const resetFilter = () => {
    setPnr("");
    setReference("");
    setStatus("");
    setBookingDate("");
    setPage(0);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h2>Booking Management</h2>
      </div>

      <form className="card mb-4" onSubmit={handleSearch}>
        <div className="card-body">
          <div className="row g-2">
            <div className="col-md-2">
              <input
                type="text"
                className="form-control"
                placeholder="PNR"
                value={pnr}
                onChange={(e) => setPnr(e.target.value)}
              />
            </div>
            <div className="col-md-2">
              <input
                type="text"
                className="form-control"
                placeholder="Booking Reference"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
              />
            </div>
            <div className="col-md-2">
              <select
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                {STATUS_OPTIONS.map((item) => (
                  <option key={item || "all"} value={item}>
                    {item || "All Statuses"}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-2">
              <input
                type="date"
                className="form-control"
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
              />
            </div>
            <div className="col-md-4 d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                Search
              </button>
              <button type="button" className="btn btn-secondary" onClick={resetFilter}>
                Reset
              </button>
            </div>
          </div>
        </div>
      </form>

      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead className="table-success">
                <tr>
                  <th>#</th>
                  <th>PNR / Ref</th>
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
                {loading ? (
                  <tr>
                    <td colSpan="10" className="text-center">
                      Loading...
                    </td>
                  </tr>
                ) : bookings.length === 0 ? (
                  <tr>
                    <td colSpan="10" className="text-center">
                      No bookings found
                    </td>
                  </tr>
                ) : (
                  bookings.map((item, index) => (
                    <tr key={item.bookingId}>
                      <td>{page * 20 + index + 1}</td>
                      <td>
                        <div>{item.pnr || "-"}</div>
                        <small className="text-muted">{item.bookingReference}</small>
                      </td>
                      <td>{item.passengerName}</td>
                      <td>{item.phone}</td>
                      <td>{item.busName || item.busNumber}</td>
                      <td>
                        {item.source} → {item.destination}
                      </td>
                      <td>{item.seats?.join(", ")}</td>
                      <td>₹ {item.totalAmount}</td>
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
                          ? new Date(item.bookingTime).toLocaleString("en-IN")
                          : "-"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="d-flex justify-content-between align-items-center mt-3">
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                disabled={page === 0}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </button>
              <span className="small text-muted">
                Page {page + 1} of {totalPages}
              </span>
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                disabled={page >= totalPages - 1}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PassengerList;
