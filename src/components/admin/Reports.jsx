import { useState } from "react";
import api from "../../api/axiosConfig";

const Reports = () => {

  const [reportType, setReportType] = useState("bookings");

  const [report, setReport] = useState("");

  const [loading, setLoading] = useState(false);

  const loadReport = async () => {

    try {

      setLoading(true);

      const res = await api.get(
        `/admin/reports/${reportType}`
      );

      setReport(res.data);

    } catch (err) {

      console.error(err);

      alert("Failed to load report");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="container">

      <div className="card shadow">

        <div className="card-header bg-primary text-white">

          <h3 className="mb-0">

            Reports

          </h3>

        </div>

        <div className="card-body">

          <div className="row">

            <div className="col-md-6">

              <label className="form-label">

                Report Type

              </label>

              <select
                className="form-select"
                value={reportType}
                onChange={(e) =>
                  setReportType(e.target.value)
                }
              >

                <option value="bookings">
                  Booking Report
                </option>

                <option value="revenue">
                  Revenue Report
                </option>

                <option value="users">
                  User Report
                </option>

              </select>

            </div>

            <div className="col-md-3 d-flex align-items-end">

              <button
                className="btn btn-primary w-100"
                onClick={loadReport}
                disabled={loading}
              >

                {loading
                  ? "Loading..."
                  : "Generate"}

              </button>

            </div>

          </div>

          <hr />

          <div
            className="border rounded p-3 bg-light"
            style={{
              minHeight: "300px",
              whiteSpace: "pre-wrap",
            }}
          >

            {report
              ? report
              : "Select report and click Generate"}

          </div>

        </div>

      </div>

    </div>

  );

};

export default Reports;