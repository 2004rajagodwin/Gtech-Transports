import { useNavigate } from "react-router-dom";
import { Bus, Clock, IndianRupee, Armchair, ArrowRight, Star } from "lucide-react";

const formatTime = (value) => {
  if (!value) return "--";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
};

const formatDuration = (minutes) => {
  if (!minutes) return "";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
};

const BusCard = ({ bus }) => {
  const navigate = useNavigate();
  const soldOut = !bus.availableSeats || bus.availableSeats === 0;

  return (
    <div className="bl-card row">
      <div className="col-12 col-md-5 bl-card__timing">
        <div className="bl-card__operator">
          <Bus className="bl-card__operator-icon" size={16} strokeWidth={2} aria-hidden="true" />
          <span className="bl-card__operator-name">
            {bus.operatorName || "Operator"} · {bus.busName || bus.busNumber}
          </span>
        </div>

        <div className="bl-card__badges">
          {bus.busCategory && <span className="bl-badge">{bus.busCategory.replace("_", " ")}</span>}
          {bus.acType && <span className="bl-badge">{bus.acType}</span>}
          {bus.seatConfiguration && (
            <span className="bl-badge">{bus.seatConfiguration.replace("_", " ")}</span>
          )}
        </div>

        <div className="bl-card__times">
          <div className="bl-card__timeblock">
            <span className="bl-card__time">{formatTime(bus.departureTime)}</span>
            <span className="bl-card__timelabel">Departure</span>
          </div>
          <div className="bl-card__divider">
            <Clock size={14} strokeWidth={2} aria-hidden="true" />
            {bus.durationMinutes ? (
              <span className="bl-card__duration">{formatDuration(bus.durationMinutes)}</span>
            ) : null}
          </div>
          <div className="bl-card__timeblock bl-card__timeblock--end">
            <span className="bl-card__time">{formatTime(bus.arrivalTime)}</span>
            <span className="bl-card__timelabel">Arrival</span>
          </div>
        </div>

        {bus.amenities?.length > 0 && (
          <div className="bl-card__amenities">
            {bus.amenities.slice(0, 4).map((a) => (
              <span key={a} className="bl-badge bl-badge--muted">{a}</span>
            ))}
          </div>
        )}
      </div>

      <div className="col-12 col-md-4 bl-card__seats">
        <div className="bl-card__seatinfo">
          <Armchair size={16} strokeWidth={2} aria-hidden="true" />
          <span className={soldOut ? "bl-card__seatcount bl-card__seatcount--empty" : "bl-card__seatcount"}>
            {soldOut ? "Sold out" : `${bus.availableSeats} seats left`}
          </span>
        </div>
        {bus.rating != null && (
          <div className="bl-card__rating">
            <Star size={14} fill="currentColor" />
            <span>{bus.rating}</span>
          </div>
        )}
      </div>

      <div className="col-12 col-md-3 bl-card__action">
        <div className="bl-card__fare">
          <span className="bl-card__farelabel">Starts from</span>
          <span className="bl-card__fareamount">
            <IndianRupee size={16} strokeWidth={2.5} aria-hidden="true" />
            {bus.fare}
          </span>
        </div>
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm w-100 mb-2"
          onClick={() => navigate(`/bus/${bus.busId}?scheduleId=${bus.scheduleId}`)}
        >
          View Details
        </button>
        <button
          type="button"
          className="bl-card__button"
          onClick={() => navigate(`/select-seats/${bus.scheduleId}`)}
          disabled={soldOut}
        >
          {soldOut ? "Sold Out" : "Select Seats"}
        </button>
      </div>
    </div>
  );
};

export default BusCard;
