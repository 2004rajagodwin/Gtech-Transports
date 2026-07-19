import { useLocation, Link, Navigate } from "react-router-dom";

const BookingConfirmation = () => {

    const location = useLocation();

    const booking = location.state;

    if (!booking) {

        return <Navigate to="/my-bookings" replace />;

    }

    return (

        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-body">

                    <div className="alert alert-success text-center">

                        <h2>🎉 Booking Confirmed</h2>

                        <p>Your payment was successful.</p>

                    </div>

                    <table className="table table-bordered">

                        <tbody>

                            <tr>
                                <th width="220">Booking ID</th>
                                <td>{booking.bookingId || "-"}</td>
                            </tr>

                            <tr>
                                <th>Passenger</th>
                                <td>{booking.passengerName || "-"}</td>
                            </tr>

                            <tr>
                                <th>Email</th>
                                <td>{booking.passengerEmail || "-"}</td>
                            </tr>

                            <tr>
                                <th>Status</th>
                                <td>{booking.status || "-"}</td>
                            </tr>

                            <tr>
                                <th>Bus</th>
                                <td>{booking.busNumber || "-"}</td>
                            </tr>

                            <tr>
                                <th>Bus Type</th>
                                <td>{booking.busType || "-"}</td>
                            </tr>

                            <tr>
                                <th>Route</th>
                                <td>

                                    {booking.source || "-"}

                                    {" → "}

                                    {booking.destination || "-"}

                                </td>
                            </tr>

                            <tr>
                                <th>Fare</th>
                                <td>

                                    ₹{booking.totalAmount || 0}

                                </td>
                            </tr>

                            <tr>
                                <th>Departure</th>
                                <td>

                                    {booking.departureTime
                                        ? booking.departureTime.replace("T", " ")
                                        : "-"}

                                </td>
                            </tr>

                            <tr>
                                <th>Arrival</th>
                                <td>

                                    {booking.arrivalTime
                                        ? booking.arrivalTime.replace("T", " ")
                                        : "-"}

                                </td>
                            </tr>
<tr>
    <th>Boarding Point</th>
    <td>{booking.boardingPoint}</td>
</tr>

<tr>
    <th>Dropping Point</th>
    <td>{booking.dropPoint}</td>
</tr>
                            <tr>

                                <th>Seats</th>

                                <td>

                                    {booking.seats?.length

                                        ? booking.seats.join(", ")

                                        : "-"}

                                </td>

                            </tr>

                            <tr>

                                <th>Razorpay Order</th>

                                <td>

                                    {booking.razorpayOrderId || "-"}

                                </td>

                            </tr>

                            <tr>

                                <th>Payment ID</th>

                                <td>

                                    {booking.razorpayPaymentId || "-"}

                                </td>

                            </tr>

                            <tr>

                                <th>Booking Time</th>

                                <td>

                                    {booking.bookingTime
                                        ? booking.bookingTime.replace("T", " ")
                                        : "-"}

                                </td>

                            </tr>

                        </tbody>

                    </table>

                    <div className="text-center mt-4">

                        <Link
                            to={`/ticket/${booking.bookingId}`}
                            className="btn btn-primary me-2"
                        >
                            Download Ticket
                        </Link>

                        <Link
                            to="/my-bookings"
                            className="btn btn-secondary"
                        >
                            My Bookings
                        </Link>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default BookingConfirmation;