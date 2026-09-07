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
import CityAutocomplete from "./CityAutocomplete";

import "../css/SearchBus.css";

const SearchBus = () => {
  const navigate = useNavigate();

  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState(() => toInputDate(new Date()));
  const minDate = toInputDate(new Date());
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
    api.get("/cities?limit=50").catch(() => {
      api.get("/routes/sources").catch(() => {});
    });
  }, []);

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
          <CityAutocomplete
            id="sb-source"
            label="From"
            value={source}
            onChange={setSource}
            placeholder="Enter Source"
          />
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
          <CityAutocomplete
            id="sb-destination"
            label="To"
            value={destination}
            onChange={setDestination}
            placeholder="Enter Destination"
          />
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
            min={minDate}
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