import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import api from "../../api/axiosConfig";
import LoadingSpinner from "../common/LoadingSpinner";

const formatTime = (value) => {
  if (!value) return "--";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const BusDetails = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const scheduleId = searchParams.get("scheduleId");
  const navigate = useNavigate();

  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const params = scheduleId ? `?scheduleId=${scheduleId}` : "";
    api
      .get(`/buses/${id}${params}`)
      .then((res) => setDetails(res.data))
      .catch(() => setError("Unable to load bus details. Please try again."))
      .finally(() => setLoading(false));
  }, [id, scheduleId]);

  if (loading) return <LoadingSpinner />;

  if (error || !details) {
    return (
      <Container className="py-5 text-center">
        <p className="text-danger">{error || "Bus not found"}</p>
        <button type="button" className="btn btn-primary" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </Container>
    );
  }

  const primaryImage = details.images?.find((i) => i.primaryImage) || details.images?.[0];

  return (
    <section className="bl-page py-4">
      <Container>
        <Row className="mb-4">
          <Col md={5}>
            {primaryImage ? (
              <img
                src={primaryImage.imageUrl}
                alt={details.busName}
                className="img-fluid rounded w-100"
                style={{ maxHeight: 280, objectFit: "cover" }}
              />
            ) : (
              <div className="bg-light rounded d-flex align-items-center justify-content-center" style={{ height: 200 }}>
                No image available
              </div>
            )}
          </Col>
          <Col md={7}>
            <h1>{details.busName || details.busNumber}</h1>
            <p className="text-muted mb-1">{details.operatorName}</p>
            <p>
              {[details.busCategory, details.acType, details.seatConfiguration]
                .filter(Boolean)
                .map((v) => v.replace("_", " "))
                .join(" · ")}
            </p>
            {details.registrationNumber && (
              <p className="small text-muted">Reg: {details.registrationNumber}</p>
            )}
            {details.description && <p>{details.description}</p>}
            {details.fare != null && (
              <p className="fs-4 fw-semibold">From ₹{details.fare}</p>
            )}
            {scheduleId && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate(`/select-seats/${scheduleId}`)}
              >
                Select Seats
              </button>
            )}
          </Col>
        </Row>

        {details.amenities?.length > 0 && (
          <Row className="mb-4">
            <Col>
              <h4>Amenities</h4>
              <div className="d-flex flex-wrap gap-2">
                {details.amenities.map((a) => (
                  <span key={a} className="badge bg-secondary">{a}</span>
                ))}
              </div>
            </Col>
          </Row>
        )}

        {details.departureTime && (
          <Row className="mb-4">
            <Col md={6}>
              <h4>Journey</h4>
              <p><strong>From:</strong> {details.source}</p>
              <p><strong>To:</strong> {details.destination}</p>
              <p><strong>Departure:</strong> {formatTime(details.departureTime)}</p>
              <p><strong>Arrival:</strong> {formatTime(details.arrivalTime)}</p>
            </Col>
          </Row>
        )}

        {details.routeStops?.length > 0 && (
          <Row className="mb-4">
            <Col>
              <h4>Route</h4>
              <ol>
                {details.routeStops.map((s) => (
                  <li key={s.id}>
                    {s.cityName} — {s.stopName}
                    {s.departureTime ? ` (${s.departureTime})` : ""}
                  </li>
                ))}
              </ol>
            </Col>
          </Row>
        )}

        <Row>
          <Col md={6} className="mb-4">
            <h4>Boarding Points</h4>
            {details.boardingPoints?.length ? (
              <ul className="list-unstyled">
                {details.boardingPoints.map((bp) => (
                  <li key={bp.id} className="mb-2 border-bottom pb-2">
                    <strong>{bp.pointName}</strong> — {bp.pickupTime}
                    {bp.landmark && <div className="small text-muted">{bp.landmark}</div>}
                    {bp.address && <div className="small">{bp.address}</div>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted">No boarding points listed.</p>
            )}
          </Col>
          <Col md={6} className="mb-4">
            <h4>Dropping Points</h4>
            {details.droppingPoints?.length ? (
              <ul className="list-unstyled">
                {details.droppingPoints.map((dp) => (
                  <li key={dp.id} className="mb-2 border-bottom pb-2">
                    <strong>{dp.pointName}</strong> — {dp.dropTime}
                    {dp.landmark && <div className="small text-muted">{dp.landmark}</div>}
                    {dp.address && <div className="small">{dp.address}</div>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted">No dropping points listed.</p>
            )}
          </Col>
        </Row>

        <div className="border rounded p-3 bg-light">
          <h5>Cancellation</h5>
          <p className="mb-0 text-muted small">
            Standard cancellation policy applies. Refund processing will be available in a future update.
          </p>
        </div>
      </Container>
    </section>
  );
};

export default BusDetails;
