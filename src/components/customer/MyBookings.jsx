import { useEffect, useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { Container, Card, Row, Col, Button, Badge, Alert } from "react-bootstrap";

import api from "../../api/axiosConfig";

import LoadingSpinner from "../common/LoadingSpinner";

import CancellationModal from "./CancellationModal";

import "../css/MyBookings.css";



const TABS = [

  { key: "upcoming", label: "Upcoming" },

  { key: "past", label: "Past" },

  { key: "cancelled", label: "Cancelled" },

];



const formatDateTime = (value) => {

  if (!value) return "-";

  const d = new Date(value);

  return Number.isNaN(d.getTime()) ? value : d.toLocaleString("en-IN");

};



const statusVariant = (status) => {

  switch (status) {

    case "CONFIRMED": return "success";

    case "PAYMENT_PENDING":

    case "PENDING": return "warning";

    case "CANCELLED": return "danger";

    case "FAILED": return "secondary";

    default: return "primary";

  }

};



const MyBookings = () => {

  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [tab, setTab] = useState("upcoming");

  const [message, setMessage] = useState("");

  const [cancelTarget, setCancelTarget] = useState(null);

  const [cancelPreview, setCancelPreview] = useState(null);

  const [cancelLoading, setCancelLoading] = useState(false);

  const [cancelError, setCancelError] = useState("");



  const loadBookings = async (selectedTab = tab) => {

    setLoading(true);

    setError("");

    try {

      const res = await api.get(`/booking/my-bookings?tab=${selectedTab}`);

      setBookings(res.data);

    } catch {

      setError("Failed to load bookings.");

    } finally {

      setLoading(false);

    }

  };



  useEffect(() => {

    loadBookings(tab);

  }, [tab]);



  const handleRetryPayment = async (bookingId) => {

    try {

      const res = await api.post(`/booking/${bookingId}/retry-payment`);

      navigate("/payment", {

        state: {

          bookingId: res.data.bookingId,

          bookingReference: res.data.bookingReference,

          razorpayOrderId: res.data.razorpayOrderId,

          amount: res.data.amount,

          key: res.data.key,

          fare: res.data.fare,

        },

      });

    } catch {

      setError("Unable to retry payment. The seats may no longer be available.");

    }

  };



  const openCancelModal = async (bookingId) => {

    setCancelTarget(bookingId);

    setCancelPreview(null);

    setCancelError("");

    try {

      const res = await api.post(`/booking/${bookingId}/cancellation-preview`);

      setCancelPreview(res.data);

    } catch (err) {

      setCancelError(err.response?.data?.message || "Unable to load cancellation preview.");

    }

  };



  const closeCancelModal = () => {

    setCancelTarget(null);

    setCancelPreview(null);

    setCancelError("");

  };



  const confirmCancel = async () => {

    if (!cancelTarget) return;

    setCancelLoading(true);

    setCancelError("");

    try {

      const res = await api.post(`/booking/cancel/${cancelTarget}`);

      setMessage(`Booking cancelled. Refund of ₹${res.data.refundAmount} is being processed.`);

      closeCancelModal();

      loadBookings(tab);

    } catch (err) {

      setCancelError(err.response?.data?.message || "Failed to cancel booking.");

    } finally {

      setCancelLoading(false);

    }

  };



  if (loading) return <LoadingSpinner />;



  return (

    <Container className="my-bookings-page py-4">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="fw-bold mb-0">My Bookings</h2>

        <Button variant="outline-primary" size="sm" onClick={() => loadBookings(tab)}>Refresh</Button>

      </div>



      <div className="booking-tabs mb-4">

        {TABS.map((item) => (

          <button

            key={item.key}

            type="button"

            className={`booking-tab ${tab === item.key ? "is-active" : ""}`}

            onClick={() => setTab(item.key)}

          >

            {item.label}

          </button>

        ))}

      </div>



      {message && <Alert variant="success" onClose={() => setMessage("")} dismissible>{message}</Alert>}

      {error && <Alert variant="danger">{error}</Alert>}



      {bookings.length === 0 ? (

        <Alert variant="info">No bookings found in this section.</Alert>

      ) : (

        <Row className="g-3">

          {bookings.map((booking) => (

            <Col xs={12} key={booking.bookingId}>

              <Card className="booking-card shadow-sm">

                <Card.Body>

                  <div className="d-flex flex-wrap justify-content-between gap-2 mb-2">

                    <div>

                      <div className="booking-card__pnr">{booking.pnr || booking.bookingReference}</div>

                      <div className="text-muted small">Ref: {booking.bookingReference}</div>

                    </div>

                    <div className="d-flex gap-1 flex-wrap">

                      <Badge bg={statusVariant(booking.status)}>{booking.status}</Badge>

                      {booking.paymentStatus && (

                        <Badge bg="info" text="dark">{booking.paymentStatus}</Badge>

                      )}

                      {booking.refundStatus && (

                        <Badge bg="secondary">Refund: {booking.refundStatus}</Badge>

                      )}

                    </div>

                  </div>



                  <div className="booking-card__route">

                    {booking.source} → {booking.destination}

                  </div>

                  <div className="text-muted small mb-2">

                    {booking.busName || booking.busNumber}

                    {booking.operatorName ? ` · ${booking.operatorName}` : ""}

                  </div>



                  <Row className="g-2 small">

                    <Col md={3}><strong>Journey:</strong> {formatDateTime(booking.departureTime)}</Col>

                    <Col md={3}><strong>Seats:</strong> {booking.seats?.join(", ") || "-"}</Col>

                    <Col md={3}><strong>Passengers:</strong> {booking.passengerCount || booking.seats?.length || 0}</Col>

                    <Col md={3}><strong>Amount:</strong> ₹{booking.totalAmount}</Col>

                  </Row>

                  {booking.refundAmount != null && booking.refundAmount > 0 && (

                    <div className="small text-success mt-2">Refund Amount: ₹{booking.refundAmount}</div>

                  )}



                  <div className="booking-card__actions mt-3">

                    <Link to={`/my-bookings/${booking.bookingId}`} className="btn btn-outline-secondary btn-sm">

                      View Details

                    </Link>

                    {booking.status === "CONFIRMED" && (

                      <>

                        <Link to={`/ticket/${booking.bookingId}`} className="btn btn-outline-primary btn-sm">

                          View Ticket

                        </Link>

                        <Button variant="outline-danger" size="sm" onClick={() => openCancelModal(booking.bookingId)}>

                          Cancel

                        </Button>

                      </>

                    )}

                    {booking.refundStatus && (

                      <Link to={`/my-bookings/${booking.bookingId}/refund`} className="btn btn-outline-info btn-sm">

                        View Refund

                      </Link>

                    )}

                    {(booking.status === "PAYMENT_PENDING" || booking.status === "PENDING") && (

                      <Button variant="primary" size="sm" onClick={() => handleRetryPayment(booking.bookingId)}>

                        Retry Payment

                      </Button>

                    )}

                  </div>

                </Card.Body>

              </Card>

            </Col>

          ))}

        </Row>

      )}



      <CancellationModal

        show={!!cancelTarget}

        onHide={closeCancelModal}

        preview={cancelPreview}

        loading={cancelLoading}

        error={cancelError}

        onConfirm={confirmCancel}

      />

    </Container>

  );

};



export default MyBookings;


