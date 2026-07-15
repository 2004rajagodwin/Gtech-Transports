import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axiosConfig";
import LoadingSpinner from "../common/LoadingSpinner";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    setLoading(true);

    try {
      const res = await api.get("/booking/my-bookings");
      setBookings(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      await api.post(`/booking/cancel/${bookingId}`);

      setBookings((prev) =>
        prev.map((booking) =>
          booking.bookingId === bookingId
            ? {
                ...booking,
                status: "CANCELLED",
              }
            : booking
        )
      );

      alert("Booking cancelled successfully.");
    } catch (err) {
      console.error(err);
      alert("Failed to cancel booking.");
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">My Bookings</h2>

        <button
          className="btn btn-primary"
          onClick={loadBookings}
        >
          Refresh
        </button>
      </div>

      {bookings.length === 0 ? (
        <div className="alert alert-info">
          No bookings found.
        </div>
      ) : (
        <div className="card shadow-sm">

          <div className="card-body">

            <div className="table-responsive">

              <table className="table table-bordered table-hover align-middle">

                <thead className="table-primary">

                  <tr>
                    <th>Booking ID</th>
                    <th>Bus</th>
                    <th>Route</th>
                    <th>Journey Date</th>
                    <th>Seats</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th style={{ minWidth: "170px" }}>
                      Actions
                    </th>
                  </tr>

                </thead>

                <tbody>

                  {bookings.map((booking) => (

                    <tr key={booking.bookingId}>

                      <td>
                        {booking.bookingId?.substring(0, 8)}
                      </td>

                      <td>
                        <strong>{booking.busNumber}</strong>
                      </td>

                      <td>
                        {booking.source} → {booking.destination}
                      </td>

                      <td>
                        {booking.departureTime
                          ? new Date(
                              booking.departureTime
                            ).toLocaleString("en-IN")
                          : booking.bookingTime
                          ? new Date(
                              booking.bookingTime
                            ).toLocaleString("en-IN")
                          : "-"}
                      </td>

                      <td>
                        {booking.seats?.length > 0
                          ? booking.seats.join(", ")
                          : "-"}
                      </td>

                      <td>
                        ₹{booking.totalAmount}
                      </td>

                      <td>

                        {booking.status === "CONFIRMED" && (
                          <span className="badge bg-success">
                            CONFIRMED
                          </span>
                        )}

                        {booking.status === "PENDING" && (
                          <span className="badge bg-warning text-dark">
                            PENDING
                          </span>
                        )}

                        {booking.status === "CANCELLED" && (
                          <span className="badge bg-danger">
                            CANCELLED
                          </span>
                        )}

                      </td>

                      <td>

                        {booking.status === "CONFIRMED" && (
                          <>
                            <Link
                              to={`/ticket/${booking.bookingId}`}
                              className="btn btn-outline-primary btn-sm me-2"
                            >
                              Ticket
                            </Link>

                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() =>
                                handleCancel(booking.bookingId)
                              }
                            >
                              Cancel
                            </button>
                          </>
                        )}

                        {booking.status === "PENDING" && (
                          <span className="text-muted">
                            Payment Pending
                          </span>
                        )}

                        {booking.status === "CANCELLED" && (
                          <span className="text-danger">
                            Cancelled
                          </span>
                        )}

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default MyBookings;