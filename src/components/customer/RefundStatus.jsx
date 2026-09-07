import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Container, Card, Alert, Button } from "react-bootstrap";
import api from "../../api/axiosConfig";
import LoadingSpinner from "../common/LoadingSpinner";

const RefundStatus = () => {
  const { bookingId } = useParams();
  const [refund, setRefund] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/refunds/${bookingId}`)
      .then((res) => setRefund(res.data))
      .catch(() => setError("Refund details not available."))
      .finally(() => setLoading(false));
  }, [bookingId]);

  if (loading) return <LoadingSpinner />;

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Refund Status</h2>
        <Link to={`/my-bookings/${bookingId}`} className="btn btn-outline-secondary btn-sm">Back</Link>
      </div>

      {error ? (
        <Alert variant="warning">{error}</Alert>
      ) : (
        <Card className="shadow-sm">
          <Card.Body>
            <h4 className="text-success mb-3">₹{refund.amount}</h4>
            <p><strong>Status:</strong> {refund.status}</p>
            <p><strong>Reference:</strong> {refund.refundReference}</p>
            <p><strong>PNR:</strong> {refund.pnr}</p>
            <p><strong>Provider:</strong> {refund.provider}</p>
            <p><strong>Created:</strong> {refund.createdAt ? new Date(refund.createdAt).toLocaleString("en-IN") : "-"}</p>
            <p><strong>Processed:</strong> {refund.processedAt ? new Date(refund.processedAt).toLocaleString("en-IN") : "Pending"}</p>
            {refund.failureReason && (
              <Alert variant="danger" className="mt-3">{refund.failureReason}</Alert>
            )}
          </Card.Body>
        </Card>
      )}

      <Button as={Link} to="/my-bookings" variant="primary" className="mt-3">Go to My Bookings</Button>
    </Container>
  );
};

export default RefundStatus;
