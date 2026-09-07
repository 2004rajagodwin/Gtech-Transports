import { useEffect, useRef, useState } from "react";
import api from "../../api/axiosConfig";

const CityAutocomplete = ({ id, label, value, onChange, placeholder }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (!showSuggestions) return undefined;

    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const endpoint = value?.trim()
          ? `/cities/search?q=${encodeURIComponent(value.trim())}&limit=10`
          : "/cities?limit=20";
        const res = await api.get(endpoint);
        setSuggestions(res.data.map((c) => c.name));
      } catch {
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(debounceRef.current);
  }, [value, showSuggestions]);

  const selectCity = (city) => (e) => {
    e.preventDefault();
    onChange(city);
    setShowSuggestions(false);
  };

  return (
    <>
      <div className="sb-field__inner">
        <label className="sb-field__label" htmlFor={id}>
          {label}
        </label>
        <input
          id={id}
          type="text"
          className="sb-field__input"
          value={value}
          placeholder={placeholder}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          onChange={(e) => onChange(e.target.value)}
          required
          autoComplete="off"
        />
      </div>
      {showSuggestions && (suggestions.length > 0 || loading) && (
        <div className="sb-suggestions">
          {loading && <div className="sb-suggestions__item">Loading...</div>}
          {!loading &&
            suggestions.map((city) => (
              <button
                type="button"
                key={city}
                className="sb-suggestions__item"
                onMouseDown={selectCity(city)}
              >
                {city}
              </button>
            ))}
        </div>
      )}
    </>
  );
};

export default CityAutocomplete;
