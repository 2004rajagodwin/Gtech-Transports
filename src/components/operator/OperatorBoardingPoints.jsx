import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";

const OperatorBoardingPoints = () => {

  const [boardingPoints, setBoardingPoints] = useState([]);

  useEffect(() => {
    loadBoardingPoints();
  }, []);

  const loadBoardingPoints = async () => {
    try {
      const res = await api.get("/operator/boarding-points");
      setBoardingPoints(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load Boarding Points");
    }
  };

  return (
    <div className="container-fluid">

      <h3 className="mb-4">
        Boarding Points
      </h3>

      <div className="card shadow">
        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-bordered table-hover">

              <thead className="table-dark">

                <tr>
                  <th>ID</th>
                  <th>Route</th>
                  <th>Boarding Point</th>
                  <th>Pickup Time</th>
                  <th>Order</th>
                </tr>

              </thead>

              <tbody>

                {boardingPoints.length === 0 ? (

                  <tr>
                    <td colSpan="5" className="text-center">
                      No Boarding Points Found
                    </td>
                  </tr>

                ) : (

                  boardingPoints.map((item) => (

                    <tr key={item.id}>

                      <td>{item.id}</td>

                      <td>{item.routeName}</td>

                      <td>{item.pointName}</td>

                      <td>{item.pickupTime}</td>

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

export default OperatorBoardingPoints;