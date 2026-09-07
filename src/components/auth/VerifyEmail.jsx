import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../../api/axiosConfig";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const [message, setMessage] = useState("Verifying your email...");
  const [error, setError] = useState("");

  useEffect(() => {
    const token = searchParams.get("token");
    if (!token) {
      setError("Invalid verification link.");
      return;
    }

    api
      .get(`/auth/verify-email?token=${encodeURIComponent(token)}`)
      .then((res) => setMessage(res.data.message || "Email verified successfully."))
      .catch((err) => {
        setError(err.response?.data?.message || "Verification failed.");
      });
  }, [searchParams]);

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow p-4 text-center">
            {error ? (
              <>
                <h3 className="text-danger">Verification Failed</h3>
                <p>{error}</p>
              </>
            ) : (
              <>
                <h3 className="text-success">Email Verified</h3>
                <p>{message}</p>
              </>
            )}
            <Link to="/login" className="btn btn-primary mt-3">
              Go to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
