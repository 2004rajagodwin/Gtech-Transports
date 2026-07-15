import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axiosConfig";

const SearchBus = () => {
  const navigate = useNavigate();

  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");

  const [sources, setSources] = useState([]);
  const [destinations, setDestinations] = useState([]);

  const [showSource, setShowSource] = useState(false);
  const [showDestination, setShowDestination] = useState(false);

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

  const handleSearch = (e) => {
    e.preventDefault();

    navigate(
      `/bus-list?source=${encodeURIComponent(
        source,
      )}&destination=${encodeURIComponent(destination)}&date=${date}`,
    );
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-7">
        <div className="card shadow">
          <div className="card-body">
            <h3 className="text-center mb-4">Search Buses</h3>

            <form onSubmit={handleSearch} autoComplete="off">
              {/* FROM */}

              <div className="mb-3 position-relative">
                <label className="form-label">From</label>

                <input
                  type="text"
                  className="form-control"
                  value={source}
                  placeholder="Enter Source"
                  onFocus={() => setShowSource(true)}
                  onBlur={() => setTimeout(() => setShowSource(false), 200)}
                  onChange={(e) => setSource(e.target.value)}
                  required
                />

                {showSource && filteredSources.length > 0 && (
                  <div
                    className="list-group position-absolute w-100"
                    style={{
                      zIndex: 999,
                      maxHeight: "250px",
                      overflowY: "auto",
                    }}
                  >
                    {filteredSources.map((city) => (
                      <button
                        type="button"
                        key={city}
                        className="list-group-item list-group-item-action"
                        onClick={() => {
                          setSource(city);
                          setShowSource(false);
                        }}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* TO */}

              <div className="mb-3 position-relative">
                <label className="form-label">To</label>

                <input
                  type="text"
                  className="form-control"
                  value={destination}
                  placeholder="Enter Destination"
                  onFocus={() => setShowDestination(true)}
                  onBlur={() =>
                    setTimeout(() => setShowDestination(false), 200)
                  }
                  onChange={(e) => setDestination(e.target.value)}
                  required
                />

                {showDestination && filteredDestinations.length > 0 && (
                  <div
                    className="list-group position-absolute w-100"
                    style={{
                      zIndex: 999,
                      maxHeight: "250px",
                      overflowY: "auto",
                    }}
                  >
                    {filteredDestinations.map((city) => (
                      <button
                        type="button"
                        key={city}
                        className="list-group-item list-group-item-action"
                        onClick={() => {
                          setDestination(city);
                          setShowDestination(false);
                        }}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* DATE */}

              <div className="mb-3">
                <label className="form-label">Journey Date</label>

                <input
                  type="date"
                  className="form-control"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <button className="btn btn-primary w-100" type="submit">
                Search Buses
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBus;
