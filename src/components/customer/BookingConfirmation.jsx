import { useLocation, Link, Navigate } from "react-router-dom";
import { Container, Card, Row, Col, Button } from "react-bootstrap";

const formatDateTime = (value) => {
  if (!value) return "-";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? String(value).replace("T", " ") : d.toLocaleString("en-IN");
};

const BookingConfirmation = () => {
  const location = useLocation();
  const booking = location.state;

  if (!booking) {
    return <Navigate to="/my-bookings" replace />;
  }

  return (
    <Container className="py-5">
      <Card className="shadow border-0">
        <Card.Body className="p-4 p-md-5">
          <div className="text-center mb-4">
            <div className="display-6 text-success mb-2">Booking Confirmed</div>
            <p className="text-muted mb-0">Your payment was verified successfully.</p>
          </div>

          <Row className="g-4">
            <Col md={6}>
              <h5>Booking Information</h5>
              <p><strong>PNR:</strong> {booking.pnr || "Generated"}</p>
              <p><strong>Reference:</strong> {booking.bookingReference}</p>
              <p><strong>Status:</strong> {booking.status}</p>
              <p><strong>Payment:</strong> {booking.paymentStatus}</p>
            </Col>
            <Col md={6}>
              <h5>Journey</h5>
              <p><strong>Route:</strong> {booking.source} → {booking.destination}</p>
              <p><strong>Bus:</strong> {booking.busName || booking.busNumber}</p>
              <p><strong>Departure:</strong> {formatDateTime(booking.departureTime)}</p>
              <p><strong>Seats:</strong> {booking.seats?.join(", ")}</p>
            </Col>
          </Row>

          {booking.passengers?.length > 0 && (
            <div className="mt-4">
              <h5>Passengers</h5>
              {booking.passengers.map((p) => (
                <div key={p.id} className="border-bottom py-2">
                  Seat {p.seatNumber}: {p.name} ({p.gender}, {p.age})
                </div>
              ))}
            </div>
          )}

          <div className="mt-4">
            <h5>Amount Paid</h5>
            <p className="fs-4 fw-bold mb-0">₹{booking.totalAmount}</p>
          </div>

          <div className="d-flex flex-wrap gap-2 justify-content-center mt-4">
            <Link to={`/ticket/${booking.bookingId}`} className="btn btn-primary">Download Ticket</Link>
            <Link to={`/my-bookings/${booking.bookingId}`} className="btn btn-outline-primary">View Details</Link>
            <Link to="/my-bookings" className="btn btn-outline-secondary">My Bookings</Link>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default BookingConfirmation;
