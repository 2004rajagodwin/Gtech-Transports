import { Modal, Button, Alert } from "react-bootstrap";

const CancellationModal = ({
  show,
  onHide,
  preview,
  loading,
  error,
  onConfirm,
}) => {
  if (!preview && !show) return null;

  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Cancel Booking</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        {preview ? (
          <>
            <p className="mb-1"><strong>PNR:</strong> {preview.pnr}</p>
            <p className="text-muted mb-3">Review the cancellation charges before confirming.</p>

            <div className="fare-line d-flex justify-content-between mb-2">
              <span>Ticket Amount</span>
              <span>₹{preview.originalAmount}</span>
            </div>
            <div className="fare-line d-flex justify-content-between mb-2 text-danger">
              <span>Cancellation Fee</span>
              <span>₹{preview.cancellationCharge}</span>
            </div>
            <div className="fare-line d-flex justify-content-between mb-3 fw-bold">
              <span>Refund Amount</span>
              <span className="text-success">₹{preview.refundAmount}</span>
            </div>

            {preview.policyRules?.length > 0 && (
              <div className="bg-light rounded p-3 mb-2">
                <h6 className="mb-2">Cancellation Policy — {preview.policyName}</h6>
                <ul className="small mb-0">
                  {preview.policyRules.map((rule) => (
                    <li key={rule.minHoursBeforeJourney}>
                      {rule.minHoursBeforeJourney}+ hours before departure → {rule.refundPercentage}% refund
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        ) : (
          <p>Loading cancellation details...</p>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-secondary" onClick={onHide} disabled={loading}>
          Keep Booking
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={loading || !preview}>
          {loading ? "Cancelling..." : "Cancel Ticket"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CancellationModal;
