import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bus,
  MapPin,
  Calendar,
  ArrowLeftRight,
  UtensilsCrossed,
  Star,
  Crown,
  Droplets,
} from "lucide-react";
import api from "../../api/axiosConfig";

import "../css/SearchBus.css";

const SearchBus = () => {
  const navigate = useNavigate();

  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState(() => toInputDate(new Date()));

  const [sources, setSources] = useState([]);
  const [destinations, setDestinations] = useState([]);

  const [showSource, setShowSource] = useState(false);
  const [showDestination, setShowDestination] = useState(false);

  const dateInputRef = useRef(null);

  const openDatePicker = () => {
    const el = dateInputRef.current;
    if (!el) return;
    if (typeof el.showPicker === "function") {
      try {
        el.showPicker();
        return;
      } catch {
        // some browsers throw if not user-triggered in the way they expect; fall back below
      }
    }
    el.focus();
    el.click();
  };

  useEffect(() => {
    loadRoutes();
  }, []);

  const loadRoutes = async () => {
    try {
      const sourceRes = await api.get("/routes/sources");
      const destinationRes = await api.get("/routes/destinations");

      setSources(sourceRes.data);
      setDestinations(destinationRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredSources = sources.filter((city) =>
    city.toLowerCase().includes(source.toLowerCase()),
  );

  const filteredDestinations = destinations.filter((city) =>
    city.toLowerCase().includes(destination.toLowerCase()),
  );

  function toInputDate(d) {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }

  function formatDisplayDate(value) {
    if (!value) return "Select date";
    const d = new Date(`${value}T00:00:00`);
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  const isSameDay = (offsetDays) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return date === toInputDate(d);
  };

  const setQuickDate = (offsetDays) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    setDate(toInputDate(d));
  };

  const handleSwap = () => {
    setSource(destination);
    setDestination(source);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    navigate(
      `/bus-list?source=${encodeURIComponent(
        source,
      )}&destination=${encodeURIComponent(destination)}&date=${date}`,
    );
  };

  // Selecting a suggestion must happen on mousedown (before the input blurs),
  // and we must preventDefault so the input never actually loses focus/blur
  // in the process. This removes the race with the onBlur+setTimeout hide logic.
  const selectSource = (city) => (e) => {
    e.preventDefault();
    setSource(city);
    setShowSource(false);
  };

  const selectDestination = (city) => (e) => {
    e.preventDefault();
    setDestination(city);
    setShowDestination(false);
  };

  return (
    <section className="sb-hero">
      <div className="sb-hero__scrim" />

      <div className="sb-hero__content">
        <div className="sb-brand">
          <span className="sb-brand__name">tripline</span>
          <span className="sb-brand__badge">MAX</span>
        </div>

        <h1 className="sb-headline">
          A truly <span className="sb-headline__accent">7-star</span> travel
          experience!
        </h1>

        <div className="sb-perks">
          <div className="sb-perk">
            <UtensilsCrossed className="sb-perk__icon" size={18} strokeWidth={2} aria-hidden="true" />
            <span>5 Course Meal</span>
          </div>
          <div className="sb-perk">
            <Star className="sb-perk__icon" size={18} strokeWidth={2} aria-hidden="true" />
            <span>Best-in-Class Volvo Buses</span>
          </div>
          <div className="sb-perk">
            <Crown className="sb-perk__icon" size={18} strokeWidth={2} aria-hidden="true" />
            <span>Gold Star Crew</span>
          </div>
          <div className="sb-perk">
            <Droplets className="sb-perk__icon" size={18} strokeWidth={2} aria-hidden="true" />
            <span>Premium Rest Stops</span>
          </div>
        </div>
      </div>

      <form className="sb-searchbar" onSubmit={handleSearch} autoComplete="off">
        <div className="sb-field sb-field--from">
          <Bus className="sb-field__icon" size={20} strokeWidth={2} aria-hidden="true" />
          <div className="sb-field__inner">
            <label className="sb-field__label" htmlFor="sb-source">
              From
            </label>
            <input
              id="sb-source"
              type="text"
              className="sb-field__input"
              value={source}
              placeholder="Enter Source"
              onFocus={() => setShowSource(true)}
              onBlur={() => setTimeout(() => setShowSource(false), 200)}
              onChange={(e) => setSource(e.target.value)}
              required
            />
          </div>

          {showSource && filteredSources.length > 0 && (
            <div className="sb-suggestions">
              {filteredSources.map((city) => (
                <button
                  type="button"
                  key={city}
                  className="sb-suggestions__item"
                  onMouseDown={selectSource(city)}
                >
                  {city}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          className="sb-swap"
          onClick={handleSwap}
          aria-label="Swap source and destination"
        >
          <ArrowLeftRight size={18} strokeWidth={2.25} aria-hidden="true" />
        </button>

        <div className="sb-field sb-field--to">
          <MapPin className="sb-field__icon" size={20} strokeWidth={2} aria-hidden="true" />
          <div className="sb-field__inner">
            <label className="sb-field__label" htmlFor="sb-destination">
              To
            </label>
            <input
              id="sb-destination"
              type="text"
              className="sb-field__input"
              value={destination}
              placeholder="Enter Destination"
              onFocus={() => setShowDestination(true)}
              onBlur={() =>
                setTimeout(() => setShowDestination(false), 200)
              }
              onChange={(e) => setDestination(e.target.value)}
              required
            />
          </div>

          {showDestination && filteredDestinations.length > 0 && (
            <div className="sb-suggestions">
              {filteredDestinations.map((city) => (
                <button
                  type="button"
                  key={city}
                  className="sb-suggestions__item"
                  onMouseDown={selectDestination(city)}
                >
                  {city}
                </button>
              ))}
            </div>
          )}
        </div>

        <div
          className="sb-field sb-field--date"
          onClick={openDatePicker}
          style={{ cursor: "pointer" }}
        >
          <Calendar className="sb-field__icon" size={20} strokeWidth={2} aria-hidden="true" />
          <div className="sb-field__inner">
            <label className="sb-field__label" htmlFor="sb-date">
              Date of Journey
            </label>
            <span className="sb-field__display">{formatDisplayDate(date)}</span>
          </div>
          <input
            id="sb-date"
            ref={dateInputRef}
            type="date"
            className="sb-field__input sb-field__input--date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div className="sb-quickdates">
          <button
            type="button"
            className={`sb-quickdate ${isSameDay(0) ? "is-active" : ""}`}
            onClick={() => setQuickDate(0)}
          >
            Today
          </button>
          <button
            type="button"
            className={`sb-quickdate ${isSameDay(1) ? "is-active" : ""}`}
            onClick={() => setQuickDate(1)}
          >
            Tomorrow
          </button>
        </div>

        <button className="sb-submit" type="submit">
          Search
        </button>
      </form>
    </section>
  );
};

export default SearchBus;