import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import LoadingSpinner from "../common/LoadingSpinner";  

const BusList = () => {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const source = searchParams.get('source');
  const destination = searchParams.get('destination');
  const date = searchParams.get('date');

useEffect(() => {
  api.post("/buses/search", {
    source,
    destination,
    travelDate: date,
  })
  .then((res) => {
    setBuses(res.data);
  })
  .catch((err) => {
    console.log(err);
  })
  .finally(() => {
    setLoading(false);
  });
}, [source, destination, date]);

  
  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h3>Available Buses: {source} → {destination} on {date}</h3>
      {buses.length === 0 ? (
        <div className="alert alert-info">No buses found for this route.</div>
      ) : (
        <div className="row">
          {buses.map((bus) => (
            <div key={bus.scheduleId} className="col-md-4 mb-3">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">{bus.busNumber} ({bus.busType})</h5>
                  <p>Departure: {bus.departureTime}</p>
                  <p>Arrival: {bus.arrivalTime}</p>
                  <p>Fare: ₹{bus.fare}</p>
                  <p>Seats Available: {bus.availableSeats}</p>
                  <button
                    className="btn btn-sm btn-success"
                    onClick={() =>navigate(`/select-seats/${bus.scheduleId}`)}
                    disabled={bus.availableSeats === 0}
                  >
                    {bus.availableSeats > 0 ? 'Select Seats' : 'Sold Out'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BusList;