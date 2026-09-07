import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Container, Card, Row, Col, Alert, Button } from "react-bootstrap";
import api from "../../api/axiosConfig";
import LoadingSpinner from "../common/LoadingSpinner";
import CancellationModal from "./CancellationModal";

const BookingDetails = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelPreview, setCancelPreview] = useState(null);
  const [showCancel, setShowCancel] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [cancelError, setCancelError] = useState("");

  const loadBooking = () => {
    api.get(`/booking/${bookingId}`)
      .then((res) => setBooking(res.data))
      .catch(() => setError("Unable to load booking details."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadBooking();
  }, [bookingId]);

  const openCancel = async () => {
    setShowCancel(true);
    setCancelError("");
    try {
      const res = await api.post(`/booking/${bookingId}/cancellation-preview`);
      setCancelPreview(res.data);
    } catch (err) {
      setCancelError(err.response?.data?.message || "Unable to load cancellation preview.");
    }
  };

  const confirmCancel = async () => {
    setCancelLoading(true);
    try {
      await api.post(`/booking/cancel/${bookingId}`);
      setShowCancel(false);
      loadBooking();
    } catch (err) {
      setCancelError(err.response?.data?.message || "Cancellation failed.");
    } finally {
      setCancelLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  if (error || !booking) {
    return (
      <Container className="py-5">
        <Alert variant="danger">{error || "Booking not found"}</Alert>
        <Button onClick={() => navigate("/my-bookings")}>Back to My Bookings</Button>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Booking Details</h2>
        <Link to="/my-bookings" className="btn btn-outline-secondary btn-sm">Back</Link>
      </div>

      <Row className="g-4">
        <Col lg={8}>
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <h4>{booking.pnr || booking.bookingReference}</h4>
              <p className="text-muted mb-1">Reference: {booking.bookingReference}</p>
              <p className="mb-0">Booking: <strong>{booking.status}</strong> · Payment: <strong>{booking.paymentStatus}</strong></p>
            </Card.Body>
          </Card>

          {booking.refund && (
            <Card className="shadow-sm mb-4 border-info">
              <Card.Body>
                <h5>Refund</h5>
                <p className="mb-1">Status: <strong>{booking.refund.status}</strong></p>
                <p className="mb-1">Amount: <strong>₹{booking.refund.amount}</strong></p>
                <p className="mb-1">Reference: {booking.refund.refundReference}</p>
                <p className="mb-0 text-muted small">Provider: {booking.refund.provider}</p>
                {booking.refund.failureReason && (
                  <Alert variant="warning" className="mt-2 mb-0 small">{booking.refund.failureReason}</Alert>
                )}
                <Link to={`/my-bookings/${bookingId}/refund`} className="btn btn-outline-info btn-sm mt-2">
                  View Refund Details
                </Link>
              </Card.Body>
            </Card>
          )}

          <Card className="shadow-sm mb-4">
            <Card.Body>
              <h5>Passengers</h5>
              {booking.passengers?.map((p) => (
                <div key={p.id} className="border-bottom py-2">
                  <strong>Seat {p.seatNumber}</strong> — {p.name}, {p.age}, {p.gender}
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="shadow-sm mb-3">
            <Card.Body>
              <h5>Fare Breakdown</h5>
              <div className="d-flex justify-content-between"><span>Base Fare</span><span>₹{booking.baseFare}</span></div>
              <div className="d-flex justify-content-between"><span>Boarding</span><span>₹{booking.boardingCharges}</span></div>
              <div className="d-flex justify-content-between"><span>Convenience</span><span>₹{booking.convenienceFee}</span></div>
              <div className="d-flex justify-content-between"><span>Tax</span><span>₹{booking.tax}</span></div>
              {booking.couponDiscount > 0 && (
                <div className="d-flex justify-content-between text-success"><span>Coupon</span><span>-₹{booking.couponDiscount}</span></div>
              )}
              {booking.offerDiscount > 0 && (
                <div className="d-flex justify-content-between text-success"><span>Offer</span><span>-₹{booking.offerDiscount}</span></div>
              )}
              <hr />
              <div className="d-flex justify-content-between fw-bold"><span>Total</span><span>₹{booking.totalAmount}</span></div>
            </Card.Body>
          </Card>

          {booking.cancellationPolicy && booking.status === "CONFIRMED" && (
            <Card className="shadow-sm mb-3">
              <Card.Body>
                <h6>Cancellation Policy</h6>
                <ul className="small mb-0">
                  {booking.cancellationPolicy.policyRules?.map((rule) => (
                    <li key={rule.minHoursBeforeJourney}>
                      {rule.minHoursBeforeJourney}+ hrs → {rule.refundPercentage}% refund
                    </li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          )}

          {booking.status === "CONFIRMED" && (
            <Button variant="outline-danger" className="w-100" onClick={openCancel}>
              Cancel Booking
            </Button>
          )}
        </Col>
      </Row>

      <CancellationModal
        show={showCancel}
        onHide={() => setShowCancel(false)}
        preview={cancelPreview}
        loading={cancelLoading}
        error={cancelError}
        onConfirm={confirmCancel}
      />
    </Container>
  );
};

export default BookingDetails;
