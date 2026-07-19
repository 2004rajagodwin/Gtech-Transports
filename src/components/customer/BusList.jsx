import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { Bus, Clock, IndianRupee, Armchair, ArrowRight } from "lucide-react";
import api from "../../api/axiosConfig";
import LoadingSpinner from "../common/LoadingSpinner";

import "../css/Buslist.css";

const SORT_OPTIONS = [
  { key: "departure", label: "Departure" },
  { key: "fare", label: "Fare" },
  { key: "seats", label: "Seats" },
];

const BusList = () => {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState("departure");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const source = searchParams.get("source");
  const destination = searchParams.get("destination");
  const date = searchParams.get("date");

  useEffect(() => {
    setLoading(true);
    setError(null);

    api
      .post("/buses/search", {
        source,
        destination,
        travelDate: date,
      })
      .then((res) => {
        setBuses(res.data);
      })
      .catch((err) => {
        console.log(err);
        setError("Something went wrong while fetching buses. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [source, destination, date]);

  const formatDisplayDate = (value) => {
    if (!value) return "";
    const d = new Date(`${value}T00:00:00`);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const parseFareValue = (fare) => {
    const n = Number(String(fare).replace(/[^0-9.]/g, ""));
    return Number.isNaN(n) ? 0 : n;
  };

  const parseTimeValue = (time) => {
    // Best-effort parse of times like "06:40 PM" for sorting purposes only.
    const match = String(time).match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
    if (!match) return 0;
    let [, h, m, period] = match;
    h = parseInt(h, 10);
    m = parseInt(m, 10);
    if (period) {
      const upper = period.toUpperCase();
      if (upper === "PM" && h !== 12) h += 12;
      if (upper === "AM" && h === 12) h = 0;
    }
    return h * 60 + m;
  };

  const sortedBuses = useMemo(() => {
    const list = [...buses];
    if (sortBy === "fare") {
      list.sort((a, b) => parseFareValue(a.fare) - parseFareValue(b.fare));
    } else if (sortBy === "seats") {
      list.sort((a, b) => (b.availableSeats || 0) - (a.availableSeats || 0));
    } else {
      list.sort(
        (a, b) => parseTimeValue(a.departureTime) - parseTimeValue(b.departureTime),
      );
    }
    return list;
  }, [buses, sortBy]);

  const getBusTypeBadges = (busType) => {
    if (!busType) return [];
    return String(busType)
      .split(/[\/,]/)
      .map((s) => s.trim())
      .filter(Boolean);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <section className="bl-page">
      <Container fluid="lg">
        <Row>
          <Col xs={12}>
            <div className="bl-routebar">
              <div className="bl-routebar__route">
                <span className="bl-routebar__city">{source}</span>
                <ArrowRight className="bl-routebar__arrow" size={18} strokeWidth={2.25} aria-hidden="true" />
                <span className="bl-routebar__city">{destination}</span>
              </div>
              <span className="bl-routebar__date">{formatDisplayDate(date)}</span>
            </div>
          </Col>
        </Row>

        <Row className="bl-summary-row align-items-center">
          <Col xs={12} md={6}>
            <h1 className="bl-heading">
              {loading
                ? "Searching buses..."
                : `${sortedBuses.length} bus${sortedBuses.length === 1 ? "" : "es"} found`}
            </h1>
          </Col>
          <Col xs={12} md={6}>
            <div className="bl-sortbar" role="group" aria-label="Sort buses">
              <span className="bl-sortbar__label">Sort by</span>
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  className={`bl-sortchip ${sortBy === opt.key ? "is-active" : ""}`}
                  onClick={() => setSortBy(opt.key)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </Col>
        </Row>

        <Row>
          <Col xs={12}>
            {error && <div className="bl-alert bl-alert--error">{error}</div>}

            {!error && sortedBuses.length === 0 && (
              <div className="bl-empty">
                <Bus className="bl-empty__icon" size={40} strokeWidth={1.5} aria-hidden="true" />
                <p className="bl-empty__title">No buses found for this route</p>
                <p className="bl-empty__subtitle">
                  Try a different date or check the source and destination.
                </p>
              </div>
            )}
          </Col>
        </Row>

        {!error &&
          sortedBuses.map((bus) => {
            const soldOut = !bus.availableSeats || bus.availableSeats === 0;
            const badges = getBusTypeBadges(bus.busType);

            return (
              <Row key={bus.scheduleId} className="bl-card">
                <Col xs={12} md={5} className="bl-card__timing">
                  <div className="bl-card__operator">
                    <Bus className="bl-card__operator-icon" size={16} strokeWidth={2} aria-hidden="true" />
                    <span className="bl-card__operator-name">{bus.busNumber}</span>
                  </div>

                  <div className="bl-card__badges">
                    {badges.map((b) => (
                      <span key={b} className="bl-badge">
                        {b}
                      </span>
                    ))}
                  </div>

                  <div className="bl-card__times">
                    <div className="bl-card__timeblock">
                      <span className="bl-card__time">{bus.departureTime}</span>
                      <span className="bl-card__timelabel">Departure</span>
                    </div>

                    <div className="bl-card__divider">
                      <Clock className="bl-card__divider-icon" size={14} strokeWidth={2} aria-hidden="true" />
                    </div>

                    <div className="bl-card__timeblock bl-card__timeblock--end">
                      <span className="bl-card__time">{bus.arrivalTime}</span>
                      <span className="bl-card__timelabel">Arrival</span>
                    </div>
                  </div>
                </Col>

                <Col xs={12} md={4} className="bl-card__seats">
                  <div className="bl-card__seatinfo">
                    <Armchair className="bl-card__seat-icon" size={16} strokeWidth={2} aria-hidden="true" />
                    <span className={soldOut ? "bl-card__seatcount bl-card__seatcount--empty" : "bl-card__seatcount"}>
                      {soldOut ? "Sold out" : `${bus.availableSeats} seats left`}
                    </span>
                  </div>
                </Col>

                <Col xs={12} md={3} className="bl-card__action">
                  <div className="bl-card__fare">
                    <span className="bl-card__farelabel">Starts from</span>
                    <span className="bl-card__fareamount">
                      <IndianRupee className="bl-card__rupee" size={16} strokeWidth={2.5} aria-hidden="true" />
                      {bus.fare}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="bl-card__button"
                    onClick={() => navigate(`/select-seats/${bus.scheduleId}`)}
                    disabled={soldOut}
                  >
                    {soldOut ? "Sold Out" : "Select Seats"}
                  </button>
                </Col>
              </Row>
            );
          })}
      </Container>
    </section>
  );
};

export default BusList;