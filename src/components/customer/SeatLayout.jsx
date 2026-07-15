import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import api from "../../api/axiosConfig";
import { useAuth } from "../../context/AuthContext";
import LoadingSpinner from "../common/LoadingSpinner";
import "../../styles/SeatLayout.css";

const SeatLayout = () => {
  const { scheduleId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const { isAuthenticated } = useAuth();

  const [bus, setBus] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load Seat Layout
  useEffect(() => {
    api
      .get(`/buses/by-schedule/${scheduleId}`)
      .then((res) => setBus(res.data))
      .catch(() => setError("Failed to load seat layout"))
      .finally(() => setLoading(false));
  }, [scheduleId]);

  // Restore selected seats after login
  useEffect(() => {
    if (location.state?.seatIds) {
      setSelectedSeats(location.state.seatIds);
    } else {
      const saved = localStorage.getItem("selectedSeats");
      if (saved) {
        setSelectedSeats(JSON.parse(saved));
      }
    }
  }, [location.state]);

  const toggleSeat = (seat) => {
    if (seat.status !== "AVAILABLE") return;

    let updated = [];

    if (selectedSeats.includes(seat.seatId)) {
      updated = selectedSeats.filter((id) => id !== seat.seatId);
    } else {
      updated = [...selectedSeats, seat.seatId];
    }

    setSelectedSeats(updated);

    localStorage.setItem("selectedSeats", JSON.stringify(updated));
  };

  const handleProceed = async () => {
    if (selectedSeats.length === 0) return;

    // Login required only before payment
    if (!isAuthenticated) {
      navigate("/login", {
        state: {
          scheduleId: Number(scheduleId),
          seatIds: selectedSeats,
        },
      });

      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/booking/initiate", {
        scheduleId: Number(scheduleId),
        seatIds: selectedSeats,
      });

      localStorage.removeItem("selectedSeats");

      navigate("/payment", {
        state: response.data,
      });
    } catch (err) {
      setError(err.response?.data?.message || "Seat booking failed");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container mt-4">

      <div className="card shadow">
        <div className="card-body">

          <h3>{bus?.busNumber}</h3>

          <p>
            <strong>Bus Type :</strong> {bus?.busType}
          </p>

          <p>
            <strong>Route :</strong> {bus?.source} → {bus?.destination}
          </p>

          <p>
            <strong>Departure :</strong>{" "}
            {bus?.departureTime?.replace("T", " ")}
          </p>

          <p>
            <strong>Arrival :</strong>{" "}
            {bus?.arrivalTime?.replace("T", " ")}
          </p>

          <p>
            <strong>Fare :</strong> ₹{bus?.fare}
          </p>

        </div>
      </div>

      {error && (
        <div className="alert alert-danger mt-3">
          {error}
        </div>
      )}

      <div className="row mt-4">

        <div className="col-md-5">

          <h5>Left Seats</h5>

          <div className="seat-grid">

            {bus?.seats
              ?.filter(
                (seat) =>
                  seat.bookable &&
                  seat.seatNumber.startsWith("L")
              )
              .map((seat) => (
                <div
                  key={seat.seatId}
                  className={`seat ${seat.status.toLowerCase()} ${
                    selectedSeats.includes(seat.seatId)
                      ? "selected"
                      : ""
                  }`}
                  onClick={() => toggleSeat(seat)}
                >
                  {seat.seatNumber}
                </div>
              ))}

          </div>

        </div>

        <div className="col-md-2"></div>

        <div className="col-md-5">

          <h5>Right Seats</h5>

          <div className="seat-grid">

            {bus?.seats
              ?.filter(
                (seat) =>
                  seat.bookable &&
                  seat.seatNumber.startsWith("R")
              )
              .map((seat) => (
                <div
                  key={seat.seatId}
                  className={`seat ${seat.status.toLowerCase()} ${
                    selectedSeats.includes(seat.seatId)
                      ? "selected"
                      : ""
                  }`}
                  onClick={() => toggleSeat(seat)}
                >
                  {seat.seatNumber}
                </div>
              ))}

          </div>

        </div>

      </div>

      <div className="mt-4">

        <h5>Center Seats</h5>

        <div className="seat-grid">

          {bus?.seats
            ?.filter((seat) => !seat.bookable)
            .map((seat) => (
              <div
                key={seat.seatId}
                className={`seat ${seat.status.toLowerCase()}`}
              >
                {seat.seatNumber}
              </div>
            ))}

        </div>

      </div>

      <div className="mt-4">

        <strong>Selected Seats :</strong>{" "}

        {selectedSeats.length === 0
          ? "None"
          : bus?.seats
              ?.filter((seat) => selectedSeats.includes(seat.seatId))
              .map((seat) => seat.seatNumber)
              .join(", ")}

      </div>

      <div className="mt-4">

        <button
          className="btn btn-primary btn-lg"
          disabled={selectedSeats.length === 0}
          onClick={handleProceed}
        >
          Proceed To Payment (₹
          {selectedSeats.length * (bus?.fare || 0)})
        </button>

      </div>

    </div>
  );
};

export default SeatLayout;