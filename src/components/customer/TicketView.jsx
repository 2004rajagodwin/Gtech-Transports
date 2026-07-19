  import { useEffect, useState } from 'react';
  import { useParams } from 'react-router-dom';
  import api from '../../api/axiosConfig';
  import { QRCodeCanvas } from 'qrcode.react';
  import LoadingSpinner from '../common/LoadingSpinner';

  const TicketView = () => {
    const { bookingId } = useParams();
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      api.get(`/booking/${bookingId}`)
        .then((res) => setBooking(res.data))
        .catch(console.error)
        .finally(() => setLoading(false));
    }, [bookingId]);

    if (loading) return <LoadingSpinner />;

    if (!booking) return <div className="alert alert-danger">Ticket not found.</div>;

    return (
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card" id="ticket-print">
            <div className="card-header bg-primary text-white">
              <h4>GT Travels - E-Ticket</h4>
            </div>
            <div className="card-body">

<p><strong>Booking ID:</strong> {booking.bookingId}</p>

<p><strong>Passenger:</strong> {booking.passengerName}</p>

<p><strong>Email:</strong> {booking.passengerEmail}</p>

<p>
  <strong>Bus:</strong> {booking.busNumber} ({booking.busType})
</p>


        <p><strong>Route:</strong> {booking.source} → {booking.destination}</p>

<p>
  <strong>Boarding Point:</strong>{" "}
  {booking.boardingPoint}
</p>

<p>
  <strong>Dropping Point:</strong>{" "}
  {booking.dropPoint}
</p>

<p>
  <strong>Departure:</strong>{" "}
  {booking.departureTime?.replace("T", " ")}
</p>

<p>
  <strong>Arrival:</strong>{" "}
  {booking.arrivalTime?.replace("T", " ")}
</p>

<p>
  <strong>Seats:</strong>{" "}
  {booking.seats.join(", ")}
</p>

<p>
  <strong>Fare:</strong> ₹{booking.totalAmount}
</p>

<p>
  <strong>Status:</strong>{" "}
  <span className="badge bg-success">
    {booking.status}
  </span>
</p>

<p>
  <strong>Booking Time:</strong>{" "}
  {booking.bookingTime?.replace("T", " ")}
</p>
              <div className="text-center mt-3">
<QRCodeCanvas
  value={JSON.stringify({
    bookingId: booking.bookingId,
    passenger: booking.passengerName,
    bus: booking.busNumber,
    seats: booking.seats,
    boarding: booking.boardingPoint,
    dropping: booking.dropPoint
  })}
  size={130}
  level="H"
  includeMargin
/>
              </div>
            </div>
            <div className="card-footer text-muted">
            <button
  className="btn btn-primary"
  onClick={() => window.print()}
>
  🖨 Print Ticket
</button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  export default TicketView;