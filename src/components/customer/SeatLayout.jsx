import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import {
  Bus,
  MapPin,
  Clock,
  IndianRupee,
  Armchair,
  AlertCircle,
} from "lucide-react";
import api from "../../api/axiosConfig";
import { useAuth } from "../../context/AuthContext";
import LoadingSpinner from "../common/LoadingSpinner";

import "../css/SeatLayout.css";

const SeatLayout = () => {
  const { scheduleId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const { isAuthenticated } = useAuth();

  const [bus, setBus] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [boardingPoints, setBoardingPoints] = useState([]);
  const [droppingPoints, setDroppingPoints] = useState([]);

  const [boardingPointId, setBoardingPointId] = useState("");
  const [droppingPointId, setDroppingPointId] = useState("");
  const [activeTab, setActiveTab] = useState("boarding");

  // Load Seat Layout
  useEffect(() => {
    api
      .get(`/buses/by-schedule/${scheduleId}`)
      .then((res) => setBus(res.data))
      .catch(() => setError("Failed to load seat layout"))
      .finally(() => setLoading(false));
  }, [scheduleId]);

  // Load Boarding & Dropping Points
  useEffect(() => {
    if (!bus?.routeId) return;

    api
      .get(`/boarding-points/route/${bus.routeId}`)
      .then((res) => setBoardingPoints(res.data))
      .catch(() => console.log("Failed to load boarding points"));

    api
      .get(`/dropping-points/route/${bus.routeId}`)
      .then((res) => setDroppingPoints(res.data))
      .catch(() => console.log("Failed to load dropping points"));
  }, [bus]);

  // Restore selected seats and points after login
  useEffect(() => {
    if (location.state?.seatIds) {
      setSelectedSeats(location.state.seatIds);
    } else {
      const saved = localStorage.getItem("selectedSeats");
      if (saved) {
        setSelectedSeats(JSON.parse(saved));
      }
    }

    if (location.state?.boardingPointId) {
      setBoardingPointId(String(location.state.boardingPointId));
    }

    if (location.state?.droppingPointId) {
      setDroppingPointId(String(location.state.droppingPointId));
    }
  }, [location.state]);

  useEffect(() => {
    if (
      !loading &&
      bus &&
      isAuthenticated &&
      location.state?.fromLogin &&
      selectedSeats.length > 0 &&
      boardingPointId &&
      droppingPointId
    ) {
      const selectedSeatDetails = bus.seats
        .filter((seat) => selectedSeats.includes(seat.seatId))
        .map((seat) => ({ seatId: seat.seatId, seatNumber: seat.seatNumber }));

      const boarding = boardingPoints.find((p) => String(p.id) === String(boardingPointId));
      const dropping = droppingPoints.find((p) => String(p.id) === String(droppingPointId));

      navigate("/checkout", {
        replace: true,
        state: {
          scheduleId: Number(scheduleId),
          seatDetails: selectedSeatDetails,
          boardingPointId: Number(boardingPointId),
          droppingPointId: Number(droppingPointId),
          boardingPointName: boarding?.pointName,
          droppingPointName: dropping?.pointName,
          bus,
        },
      });
    }
  }, [
    loading,
    bus,
    isAuthenticated,
    location.state,
    selectedSeats,
    boardingPointId,
    droppingPointId,
    boardingPoints,
    droppingPoints,
    navigate,
    scheduleId,
  ]);

  const toggleSeat = (seat) => {
    if (seat.status !== "AVAILABLE") return;

    let updated = [];

    if (selectedSeats.includes(seat.seatId)) {
      updated = selectedSeats.filter((id) => id !== seat.seatId);
    } else {
      updated = [...selectedSeats, seat.seatId];
    }

    setSelectedSeats(updated);
    setError("");
    localStorage.setItem("selectedSeats", JSON.stringify(updated));
  };

  const handleProceed = async () => {
    if (selectedSeats.length === 0) return;

    if (!boardingPointId || !droppingPointId) {
      setError("Please select Boarding and Dropping Points");
      return;
    }

    if (!isAuthenticated) {
      navigate("/login", {
        state: {
          scheduleId: Number(scheduleId),
          seatIds: selectedSeats,
          boardingPointId,
          droppingPointId,
          returnTo: `/select-seats/${scheduleId}`,
        },
      });
      return;
    }

    const selectedSeatDetails = bus.seats
      .filter((seat) => selectedSeats.includes(seat.seatId))
      .map((seat) => ({ seatId: seat.seatId, seatNumber: seat.seatNumber }));

    const boarding = boardingPoints.find((p) => String(p.id) === String(boardingPointId));
    const dropping = droppingPoints.find((p) => String(p.id) === String(droppingPointId));

    navigate("/checkout", {
      state: {
        scheduleId: Number(scheduleId),
        seatDetails: selectedSeatDetails,
        boardingPointId: Number(boardingPointId),
        droppingPointId: Number(droppingPointId),
        boardingPointName: boarding?.pointName,
        droppingPointName: dropping?.pointName,
        bus,
      },
    });
  };

  const getSeatStatusClass = (seat) => {
    if (selectedSeats.includes(seat.seatId)) return "sl-seat--selected";

    switch (String(seat.status).toUpperCase()) {
      case "AVAILABLE":
        return "sl-seat--available";
      case "MALE":
        return "sl-seat--male";
      case "FEMALE":
        return "sl-seat--female";
      case "BOOKED":
      case "SOLD":
      case "UNAVAILABLE":
        return "sl-seat--booked";
      default:
        return "sl-seat--booked";
    }
  };

  const chunkPairs = (arr) => {
    const rows = [];
    for (let i = 0; i < arr.length; i += 2) {
      rows.push(arr.slice(i, i + 2));
    }
    return rows;
  };

  const leftSeats = useMemo(
    () =>
      bus?.seats?.filter((s) => s.bookable && s.seatNumber.startsWith("L")) ||
      [],
    [bus],
  );

  const rightSeats = useMemo(
    () =>
      bus?.seats?.filter((s) => s.bookable && s.seatNumber.startsWith("R")) ||
      [],
    [bus],
  );

  const leftRows = useMemo(() => chunkPairs(leftSeats), [leftSeats]);
  const rightRows = useMemo(() => chunkPairs(rightSeats), [rightSeats]);
  const rowCount = Math.max(leftRows.length, rightRows.length);

  const centerSeats = useMemo(
    () => bus?.seats?.filter((s) => !s.bookable) || [],
    [bus],
  );

  const selectedSeatNumbers = useMemo(
    () =>
      bus?.seats
        ?.filter((seat) => selectedSeats.includes(seat.seatId))
        .map((seat) => seat.seatNumber) || [],
    [bus, selectedSeats],
  );

  const totalFare = selectedSeats.length * (bus?.fare || 0);

  const renderSeat = (seat) => (
    <button
      type="button"
      key={seat.seatId}
      className={`sl-seat ${getSeatStatusClass(seat)}`}
      onClick={() => toggleSeat(seat)}
      disabled={seat.status !== "AVAILABLE" && !selectedSeats.includes(seat.seatId)}
      aria-label={`Seat ${seat.seatNumber}`}
    >
      {seat.seatNumber}
    </button>
  );

  const renderPointList = (points, selectedId, onSelect) => {
    if (!points.length) {
      return <p className="sl-points__empty">No points available for this route.</p>;
    }

    return (
      <ul className="sl-points__list">
        {points.map((point) => (
          <li key={point.id}>
            <label
              className={`sl-points__item ${
                String(selectedId) === String(point.id) ? "is-selected" : ""
              }`}
            >
              <input
                type="radio"
                name="sl-point"
                checked={String(selectedId) === String(point.id)}
                onChange={() => onSelect(String(point.id))}
              />
              <span className="sl-points__radio" aria-hidden="true" />
              <span className="sl-points__info">
                <span className="sl-points__name">{point.pointName}</span>
                {(point.address || point.landmark) && (
                  <span className="sl-points__address">
                    {point.address || point.landmark}
                  </span>
                )}
              </span>
              {point.time && <span className="sl-points__time">{point.time}</span>}
            </label>
          </li>
        ))}
      </ul>
    );
  };

  if (loading) return <LoadingSpinner />;

  return (
    <section className="sl-page">
      <Container fluid="lg">
        <Row>
          <Col xs={12}>
            <div className="sl-summary">
              <div className="sl-summary__main">
                <div className="sl-summary__operator">
                  <Bus className="sl-summary__icon" size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{bus?.busNumber}</span>
                  {bus?.busType && <span className="sl-summary__type">{bus.busType}</span>}
                </div>
                <div className="sl-summary__route">
                  <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                  {bus?.source} <span className="sl-summary__arrow">→</span> {bus?.destination}
                </div>
              </div>

              <div className="sl-summary__times">
                <div className="sl-summary__timeblock">
                  <Clock size={14} strokeWidth={2} aria-hidden="true" />
                  <div>
                    <span className="sl-summary__timelabel">Departure</span>
                    <span className="sl-summary__timevalue">
                      {bus?.departureTime?.replace("T", " ")}
                    </span>
                  </div>
                </div>
                <div className="sl-summary__timeblock">
                  <Clock size={14} strokeWidth={2} aria-hidden="true" />
                  <div>
                    <span className="sl-summary__timelabel">Arrival</span>
                    <span className="sl-summary__timevalue">
                      {bus?.arrivalTime?.replace("T", " ")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="sl-summary__fare">
                <span className="sl-summary__farelabel">Fare / seat</span>
                <span className="sl-summary__fareamount">
                  <IndianRupee size={16} strokeWidth={2.5} aria-hidden="true" />
                  {bus?.fare}
                </span>
              </div>
            </div>
          </Col>
        </Row>

        {error && (
          <Row>
            <Col xs={12}>
              <div className="sl-alert">
                <AlertCircle size={16} strokeWidth={2} aria-hidden="true" />
                {error}
              </div>
            </Col>
          </Row>
        )}

        <Row className="sl-body">
          <Col xs={12} lg={7}>
            <div className="sl-panel">
              <div className="sl-legend">
                <span className="sl-legend__item">
                  <i className="sl-seat sl-seat--available sl-legend__swatch" />
                  Available
                </span>
                <span className="sl-legend__item">
                  <i className="sl-seat sl-seat--selected sl-legend__swatch" />
                  Selected
                </span>
                <span className="sl-legend__item">
                  <i className="sl-seat sl-seat--male sl-legend__swatch" />
                  Male
                </span>
                <span className="sl-legend__item">
                  <i className="sl-seat sl-seat--female sl-legend__swatch" />
                  Female
                </span>
                <span className="sl-legend__item">
                  <i className="sl-seat sl-seat--booked sl-legend__swatch" />
                  Booked
                </span>
              </div>

              <div className="sl-cabin">
                <div className="sl-cabin__grid">
                  <div className="sl-cabin__row sl-cabin__row--driver">
                    <div className="sl-cabin__pair">
                      <span className="sl-cabin__wheel" aria-hidden="true">
                        ◎
                      </span>
                    </div>
                    <div className="sl-cabin__aisle" aria-hidden="true" />
                    <div className="sl-cabin__pair" />
                  </div>

                  {rowCount === 0 ? (
                    <p className="sl-cabin__empty">No seats</p>
                  ) : (
                    Array.from({ length: rowCount }).map((_, i) => (
                      <div className="sl-cabin__row" key={i}>
                        <div className="sl-cabin__pair">
                          {(leftRows[i] || []).map(renderSeat)}
                        </div>
                        <div className="sl-cabin__aisle" aria-hidden="true" />
                        <div className="sl-cabin__pair">
                          {(rightRows[i] || []).map(renderSeat)}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {centerSeats.length > 0 && (
                  <div className="sl-cabin__center">
                    <span className="sl-cabin__blocklabel">Other Seats</span>
                    <div className="sl-seat-grid sl-seat-grid--center">
                      {centerSeats.map((seat) => (
                        <div
                          key={seat.seatId}
                          className={`sl-seat ${getSeatStatusClass(seat)} sl-seat--static`}
                        >
                          {seat.seatNumber}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Col>

          <Col xs={12} lg={5}>
            <div className="sl-panel sl-points">
              <div className="sl-points__tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "boarding"}
                  className={`sl-points__tab ${activeTab === "boarding" ? "is-active" : ""}`}
                  onClick={() => setActiveTab("boarding")}
                >
                  Boarding Point
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "dropping"}
                  className={`sl-points__tab ${activeTab === "dropping" ? "is-active" : ""}`}
                  onClick={() => setActiveTab("dropping")}
                >
                  Dropping Point
                </button>
              </div>

              <div className="sl-points__body">
                {activeTab === "boarding"
                  ? renderPointList(boardingPoints, boardingPointId, setBoardingPointId)
                  : renderPointList(droppingPoints, droppingPointId, setDroppingPointId)}
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      <div className="sl-footer">
        <Container fluid="lg">
          <div className="sl-footer__inner">
            <div className="sl-footer__seats">
              <Armchair size={18} strokeWidth={2} aria-hidden="true" />
              <div>
                <span className="sl-footer__seatslabel">
                  {selectedSeats.length === 0
                    ? "No seats selected"
                    : `${selectedSeats.length} seat${selectedSeats.length > 1 ? "s" : ""} selected`}
                </span>
                {selectedSeatNumbers.length > 0 && (
                  <span className="sl-footer__seatnumbers">
                    {selectedSeatNumbers.join(", ")}
                  </span>
                )}
              </div>
            </div>

            <div className="sl-footer__fare">
              <span className="sl-footer__faretotal">
                <IndianRupee size={18} strokeWidth={2.5} aria-hidden="true" />
                {totalFare}
              </span>
              <button
                type="button"
                className="sl-footer__button"
                disabled={selectedSeats.length === 0}
                onClick={handleProceed}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default SeatLayout;