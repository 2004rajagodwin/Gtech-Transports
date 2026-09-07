import { useCallback, useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Modal, Button } from "react-bootstrap";
import { ArrowRight } from "lucide-react";
import api from "../../api/axiosConfig";
import LoadingSpinner from "../common/LoadingSpinner";
import BusCard from "./BusCard";
import BusFilter from "./BusFilter";

import "../css/Buslist.css";

const SORT_OPTIONS = [
  { key: "recommended", label: "Recommended" },
  { key: "price-low", label: "Price: Low" },
  { key: "price-high", label: "Price: High" },
  { key: "departure-early", label: "Departure: Early" },
  { key: "departure-late", label: "Departure: Late" },
  { key: "duration-short", label: "Duration: Short" },
];

const defaultFilters = {
  busType: null,
  seatType: null,
  minPrice: null,
  maxPrice: null,
  departureFrom: null,
  departureTo: null,
  timeWindow: "",
  amenities: [],
};

const BusList = () => {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState("recommended");
  const [filters, setFilters] = useState(defaultFilters);
  const [appliedFilters, setAppliedFilters] = useState(defaultFilters);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const source = searchParams.get("source");
  const destination = searchParams.get("destination");
  const date = searchParams.get("date");

  const fetchBuses = useCallback(() => {
    setLoading(true);
    setError(null);

    api
      .post("/buses/search", {
        source,
        destination,
        date,
        page,
        size: 10,
        sort: sortBy,
        busType: appliedFilters.busType || undefined,
        seatType: appliedFilters.seatType || undefined,
        minPrice: appliedFilters.minPrice ?? undefined,
        maxPrice: appliedFilters.maxPrice ?? undefined,
        departureFrom: appliedFilters.departureFrom || undefined,
        departureTo: appliedFilters.departureTo || undefined,
        amenities: appliedFilters.amenities?.length ? appliedFilters.amenities : undefined,
      })
      .then((res) => {
        setBuses(res.data.content || []);
        setTotalPages(res.data.totalPages || 0);
        setTotalElements(res.data.totalElements || 0);
      })
      .catch(() => {
        setError("Something went wrong while fetching buses. Please try again.");
      })
      .finally(() => setLoading(false));
  }, [source, destination, date, page, sortBy, appliedFilters]);

  useEffect(() => {
    fetchBuses();
  }, [fetchBuses]);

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

  const applyFilters = () => {
    setAppliedFilters(filters);
    setPage(0);
    setShowMobileFilters(false);
  };

  if (loading && buses.length === 0) return <LoadingSpinner />;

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
          <Col xs={12} md={4}>
            <h1 className="bl-heading">
              {totalElements} bus{totalElements === 1 ? "" : "es"} found
            </h1>
          </Col>
          <Col xs={12} md={5}>
            <div className="bl-sortbar" role="group" aria-label="Sort buses">
              <span className="bl-sortbar__label">Sort by</span>
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  className={`bl-sortchip ${sortBy === opt.key ? "is-active" : ""}`}
                  onClick={() => { setSortBy(opt.key); setPage(0); }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </Col>
          <Col xs={12} md={3} className="d-md-none">
            <Button variant="outline-primary" className="w-100" onClick={() => setShowMobileFilters(true)}>
              Filters
            </Button>
          </Col>
        </Row>

        <Row>
          <Col md={3} className="d-none d-md-block">
            <BusFilter filters={filters} onChange={setFilters} onApply={applyFilters} />
          </Col>

          <Col md={9}>
            {error && (
              <div className="bl-alert bl-alert--error">
                {error}
                <button type="button" className="btn btn-link btn-sm" onClick={fetchBuses}>
                  Retry
                </button>
              </div>
            )}

            {!error && buses.length === 0 && (
              <div className="bl-empty">
                <p className="bl-empty__title">No buses found for this route</p>
                <p className="bl-empty__subtitle">
                  Try a different date, adjust filters, or check the source and destination.
                </p>
              </div>
            )}

            {loading && <div className="text-center py-3">Updating results...</div>}

            {!error && buses.map((bus) => (
              <BusCard key={bus.scheduleId} bus={bus} />
            ))}

            {totalPages > 1 && (
              <div className="d-flex justify-content-center gap-2 my-4">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  disabled={page === 0}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </button>
                <span className="align-self-center">
                  Page {page + 1} of {totalPages}
                </span>
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  disabled={page >= totalPages - 1}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </Col>
        </Row>
      </Container>

      <Modal show={showMobileFilters} onHide={() => setShowMobileFilters(false)} fullscreen="md-down">
        <Modal.Header closeButton>
          <Modal.Title>Filters</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <BusFilter filters={filters} onChange={setFilters} onApply={applyFilters} mobile />
        </Modal.Body>
      </Modal>
    </section>
  );
};

export default BusList;
