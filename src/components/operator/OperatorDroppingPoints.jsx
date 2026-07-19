import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";

const OperatorDroppingPoints = () => {

  const [droppingPoints, setDroppingPoints] = useState([]);

  useEffect(() => {
    loadDroppingPoints();
  }, []);

  const loadDroppingPoints = async () => {
    try {
      const res = await api.get("/operator/dropping-points");
      setDroppingPoints(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load Dropping Points");
    }
  };

  return (
    <div className="container-fluid">

      <h3 className="mb-4">
        Dropping Points
      </h3>

      <div className="card shadow">

        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-bordered table-hover">

              <thead className="table-dark">

                <tr>
                  <th>ID</th>
                  <th>Route</th>
                  <th>Dropping Point</th>
                  <th>Drop Time</th>
                  <th>Order</th>
                </tr>

              </thead>

              <tbody>

                {droppingPoints.length === 0 ? (

                  <tr>
                    <td colSpan="5" className="text-center">
                      No Dropping Points Found
                    </td>
                  </tr>

                ) : (

                  droppingPoints.map((item) => (

                    <tr key={item.id}>

                      <td>{item.id}</td>

                      <td>{item.routeName}</td>

                      <td>{item.pointName}</td>

                      <td>{item.dropTime}</td>

                      <td>{item.sequenceNo}</td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );

};

export default OperatorDroppingPoints;