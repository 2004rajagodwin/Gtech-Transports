import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";

const TIME_WINDOWS = [
  { key: "", label: "Any time", from: null, to: null },
  { key: "before-6", label: "Before 6 AM", from: "00:00", to: "06:00" },
  { key: "6-12", label: "6 AM – 12 PM", from: "06:00", to: "12:00" },
  { key: "12-18", label: "12 PM – 6 PM", from: "12:00", to: "18:00" },
  { key: "after-18", label: "After 6 PM", from: "18:00", to: "23:59" },
];

const BusFilter = ({ filters, onChange, onApply, mobile = false }) => {
  const [amenities, setAmenities] = useState([]);

  useEffect(() => {
    api.get("/amenities").then((res) => setAmenities(res.data)).catch(() => {});
  }, []);

  const update = (key, value) => onChange({ ...filters, [key]: value });

  const toggleAmenity = (id) => {
    const current = filters.amenities || [];
    const next = current.includes(id)
      ? current.filter((a) => a !== id)
      : [...current, id];
    update("amenities", next);
  };

  const setTimeWindow = (window) => {
    onChange({
      ...filters,
      departureFrom: window.from,
      departureTo: window.to,
      timeWindow: window.key,
    });
  };

  return (
    <div className={`bl-filters ${mobile ? "bl-filters--mobile" : ""}`}>
      <h3 className="bl-filters__title">Filters</h3>

      <label className="bl-filters__label">Bus type</label>
      <select
        className="form-select form-select-sm mb-3"
        value={filters.busType || ""}
        onChange={(e) => update("busType", e.target.value || null)}
      >
        <option value="">All</option>
        {["AC", "NON_AC", "VOLVO", "ELECTRIC", "LUXURY"].map((t) => (
          <option key={t} value={t}>{t.replace("_", " ")}</option>
        ))}
      </select>

      <label className="bl-filters__label">Seat type</label>
      <select
        className="form-select form-select-sm mb-3"
        value={filters.seatType || ""}
        onChange={(e) => update("seatType", e.target.value || null)}
      >
        <option value="">All</option>
        {["SEATER", "SLEEPER", "SEMI_SLEEPER"].map((t) => (
          <option key={t} value={t}>{t.replace("_", " ")}</option>
        ))}
      </select>

      <label className="bl-filters__label">Price range (₹)</label>
      <div className="d-flex gap-2 mb-3">
        <input
          type="number"
          className="form-control form-control-sm"
          placeholder="Min"
          value={filters.minPrice ?? ""}
          onChange={(e) => update("minPrice", e.target.value ? Number(e.target.value) : null)}
        />
        <input
          type="number"
          className="form-control form-control-sm"
          placeholder="Max"
          value={filters.maxPrice ?? ""}
          onChange={(e) => update("maxPrice", e.target.value ? Number(e.target.value) : null)}
        />
      </div>

      <label className="bl-filters__label">Departure time</label>
      <div className="bl-filters__chips mb-3">
        {TIME_WINDOWS.map((w) => (
          <button
            key={w.key || "any"}
            type="button"
            className={`bl-sortchip ${filters.timeWindow === w.key ? "is-active" : ""}`}
            onClick={() => setTimeWindow(w)}
          >
            {w.label}
          </button>
        ))}
      </div>

      {amenities.length > 0 && (
        <>
          <label className="bl-filters__label">Amenities</label>
          <div className="bl-filters__amenities mb-3">
            {amenities.map((a) => (
              <label key={a.id} className="bl-filters__check">
                <input
                  type="checkbox"
                  checked={(filters.amenities || []).includes(a.id)}
                  onChange={() => toggleAmenity(a.id)}
                />
                <span>{a.name}</span>
              </label>
            ))}
          </div>
        </>
      )}

      <button type="button" className="btn btn-primary btn-sm w-100" onClick={onApply}>
        Apply Filters
      </button>
    </div>
  );
};

export default BusFilter;
