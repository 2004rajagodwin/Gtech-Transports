import { useEffect, useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button, Form, Alert, InputGroup } from "react-bootstrap";
import api from "../../api/axiosConfig";
import { useAuth } from "../../context/AuthContext";
import LoadingSpinner from "../common/LoadingSpinner";
import "../css/Checkout.css";

const GENDERS = ["MALE", "FEMALE", "OTHER"];

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const checkoutState = location.state;
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fare, setFare] = useState(null);
  const [savedPassengers, setSavedPassengers] = useState([]);
  const [passengers, setPassengers] = useState([]);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [couponError, setCouponError] = useState("");

  const seatDetails = checkoutState?.seatDetails || [];
  const scheduleId = checkoutState?.scheduleId;
  const boardingPointId = checkoutState?.boardingPointId;
  const droppingPointId = checkoutState?.droppingPointId;
  const bus = checkoutState?.bus;

  const loadFare = useCallback(async (code = appliedCoupon) => {
    const res = await api.post("/booking/fare-preview", {
      scheduleId,
      seatIds: seatDetails.map((s) => s.seatId),
      boardingPointId,
      droppingPointId,
      couponCode: code || undefined,
    });
    setFare(res.data);
  }, [scheduleId, seatDetails, boardingPointId, droppingPointId, appliedCoupon]);

  useEffect(() => {
    if (!checkoutState || !scheduleId || !seatDetails.length) {
      setLoading(false);
      return;
    }

    const init = async () => {
      try {
        const [fareRes, savedRes] = await Promise.all([
          api.post("/booking/fare-preview", {
            scheduleId,
            seatIds: seatDetails.map((s) => s.seatId),
            boardingPointId,
            droppingPointId,
          }),
          api.get("/passengers").catch(() => ({ data: [] })),
        ]);
        setFare(fareRes.data);
        setSavedPassengers(savedRes.data);
        setPassengers(
          seatDetails.map((seat) => ({
            seatId: seat.seatId,
            seatNumber: seat.seatNumber,
            name: user?.name || "",
            age: "",
            gender: "MALE",
            mobile: user?.phone || "",
            email: user?.email || "",
            savedPassengerId: "",
          })),
        );
      } catch {
        setError("Unable to load fare details. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [checkoutState, scheduleId, seatDetails, boardingPointId, droppingPointId, user]);

  const applyCoupon = async () => {
    setCouponError("");
    setCouponMessage("");
    try {
      const res = await api.post("/coupons/validate", {
        couponCode: couponCode.trim(),
        scheduleId,
        seatIds: seatDetails.map((s) => s.seatId),
        boardingPointId,
        droppingPointId,
      });
      setAppliedCoupon(res.data.couponCode);
      setFare(res.data.fare);
      setCouponMessage(`Coupon applied! You save ₹${res.data.discountAmount}`);
    } catch (err) {
      setCouponError(err.response?.data?.message || "Invalid coupon code.");
    }
  };

  const removeCoupon = async () => {
    setAppliedCoupon("");
    setCouponCode("");
    setCouponMessage("");
    setCouponError("");
    try {
      await loadFare("");
    } catch {
      setCouponError("Unable to refresh fare.");
    }
  };

  const updatePassenger = (index, field, value) => {
    setPassengers((prev) =>
      prev.map((p, i) => (i === index ? { ...p, [field]: value } : p)),
    );
  };

  const applySavedPassenger = (index, savedId) => {
    const saved = savedPassengers.find((s) => String(s.id) === String(savedId));
    if (!saved) return;
    setPassengers((prev) =>
      prev.map((p, i) =>
        i === index
          ? {
              ...p,
              savedPassengerId: saved.id,
              name: saved.name,
              age: saved.age,
              gender: saved.gender,
              mobile: saved.mobile || "",
              email: saved.email || "",
            }
          : p,
      ),
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const response = await api.post("/booking/initiate", {
        scheduleId,
        seatIds: seatDetails.map((s) => s.seatId),
        boardingPointId,
        droppingPointId,
        couponCode: appliedCoupon || undefined,
        passengers: passengers.map((p) => ({
          seatId: p.seatId,
          name: p.name,
          age: Number(p.age),
          gender: p.gender,
          mobile: p.mobile,
          email: p.email,
          savedPassengerId: p.savedPassengerId || null,
        })),
      });
      navigate("/payment", { state: response.data });
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!checkoutState) {
    return (
      <Container className="py-5 text-center">
        <Alert variant="warning">Checkout session expired. Please select seats again.</Alert>
        <Button onClick={() => navigate("/search")}>Back to Search</Button>
      </Container>
    );
  }

  if (loading) return <LoadingSpinner />;

  return (
    <section className="checkout-page py-4">
      <Container>
        <div className="checkout-steps mb-4">
          <span className="done">1. Seats</span>
          <span className="done">2. Points</span>
          <span className="active">3. Passengers</span>
          <span>4. Payment</span>
        </div>

        <Row className="g-4">
          <Col lg={8}>
            <form onSubmit={handleSubmit}>
              <h4 className="mb-3">Passenger Details</h4>
              {passengers.map((passenger, index) => (
                <Card key={passenger.seatId} className="shadow-sm mb-3 passenger-card">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5 className="mb-0">Seat {passenger.seatNumber}</h5>
                      {savedPassengers.length > 0 && (
                        <Form.Select
                          size="sm"
                          style={{ maxWidth: 220 }}
                          value={passenger.savedPassengerId || ""}
                          onChange={(e) => applySavedPassenger(index, e.target.value)}
                        >
                          <option value="">Use saved passenger</option>
                          {savedPassengers.map((sp) => (
                            <option key={sp.id} value={sp.id}>{sp.name}</option>
                          ))}
                        </Form.Select>
                      )}
                    </div>
                    <Row className="g-3">
                      <Col md={6}>
                        <Form.Label>Name</Form.Label>
                        <Form.Control required value={passenger.name}
                          onChange={(e) => updatePassenger(index, "name", e.target.value)} />
                      </Col>
                      <Col md={3}>
                        <Form.Label>Age</Form.Label>
                        <Form.Control required type="number" min="1" max="120" value={passenger.age}
                          onChange={(e) => updatePassenger(index, "age", e.target.value)} />
                      </Col>
                      <Col md={3}>
                        <Form.Label>Gender</Form.Label>
                        <Form.Select required value={passenger.gender}
                          onChange={(e) => updatePassenger(index, "gender", e.target.value)}>
                          {GENDERS.map((g) => <option key={g} value={g}>{g}</option>)}
                        </Form.Select>
                      </Col>
                      <Col md={6}>
                        <Form.Label>Mobile</Form.Label>
                        <Form.Control value={passenger.mobile}
                          onChange={(e) => updatePassenger(index, "mobile", e.target.value)} />
                      </Col>
                      <Col md={6}>
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" value={passenger.email}
                          onChange={(e) => updatePassenger(index, "email", e.target.value)} />
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              ))}

              {error && <Alert variant="danger">{error}</Alert>}
              <Button type="submit" size="lg" disabled={submitting} className="w-100">
                {submitting ? "Processing..." : "Proceed to Payment"}
              </Button>
            </form>
          </Col>

          <Col lg={4}>
            <Card className="shadow-sm fare-card sticky-top mb-3">
              <Card.Body>
                <h5 className="mb-3">Coupon Code</h5>
                {!appliedCoupon ? (
                  <InputGroup className="mb-2">
                    <Form.Control
                      placeholder="Enter coupon"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    />
                    <Button variant="outline-primary" onClick={applyCoupon} disabled={!couponCode.trim()}>
                      Apply
                    </Button>
                  </InputGroup>
                ) : (
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="text-success fw-semibold">{appliedCoupon} applied</span>
                    <Button variant="link" size="sm" className="p-0" onClick={removeCoupon}>Remove</Button>
                  </div>
                )}
                {couponMessage && <Alert variant="success" className="py-2 small mb-0">{couponMessage}</Alert>}
                {couponError && <Alert variant="danger" className="py-2 small mb-0">{couponError}</Alert>}
              </Card.Body>
            </Card>

            <Card className="shadow-sm fare-card sticky-top">
              <Card.Body>
                <h5 className="mb-3">Fare Summary</h5>
                {fare ? (
                  <>
                    <div className="fare-line"><span>Base Fare</span><span>₹{fare.baseFare}</span></div>
                    <div className="fare-line"><span>Boarding Charges</span><span>₹{fare.boardingCharges}</span></div>
                    <div className="fare-line"><span>Convenience Fee</span><span>₹{fare.convenienceFee}</span></div>
                    <div className="fare-line"><span>Tax</span><span>₹{fare.tax}</span></div>
                    {fare.couponDiscount > 0 && (
                      <div className="fare-line text-success"><span>Coupon Discount</span><span>-₹{fare.couponDiscount}</span></div>
                    )}
                    {fare.offerDiscount > 0 && (
                      <div className="fare-line text-success"><span>Offer Discount</span><span>-₹{fare.offerDiscount}</span></div>
                    )}
                    <hr />
                    <div className="fare-line fare-total"><span>Total</span><span>₹{fare.totalAmount}</span></div>
                  </>
                ) : (
                  <p className="text-muted">Fare unavailable</p>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Checkout;
