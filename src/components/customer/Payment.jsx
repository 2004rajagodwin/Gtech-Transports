import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axiosConfig";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [sdkLoaded, setSdkLoaded] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [missingState, setMissingState] = useState(false);

  const paymentState = location.state;
  const bookingId = paymentState?.bookingId;
  const bookingReference = paymentState?.bookingReference;
  const razorpayOrderId = paymentState?.razorpayOrderId;
  const amount = paymentState?.amount;
  const key = paymentState?.key;
  const fare = paymentState?.fare;

  useEffect(() => {
    if (!paymentState) {
      setMissingState(true);
    }
  }, [paymentState]);

  useEffect(() => {
    if (!paymentState) {
      return;
    }

    if (window.Razorpay) {
      setSdkLoaded(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;

    script.onload = () => setSdkLoaded(true);
    script.onerror = () => alert("Unable to load Razorpay SDK.");

    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [paymentState]);

  const handlePayment = () => {
    if (!sdkLoaded) {
      alert("Payment gateway is loading. Please wait.");
      return;
    }

    const options = {
      key,
      amount: amount * 100,
      currency: "INR",
      name: "GT Travels",
      description: "Bus Ticket Booking",
      order_id: razorpayOrderId,
      prefill: {
        name: user?.name || "",
        email: user?.email || "",
        contact: user?.phone || "",
      },
      theme: { color: "#0d6efd" },
      handler: async function (response) {
        setProcessing(true);

        try {
          const res = await api.post("/booking/confirm", {
            bookingId,
            paymentId: response.razorpay_payment_id,
            orderId: razorpayOrderId,
            signature: response.razorpay_signature,
          });

          navigate("/booking-confirmation", { state: res.data });
        } catch (err) {
          console.error(err);
          setProcessing(false);
          alert("Payment verification failed. Please contact support.");
        }
      },
      modal: {
        ondismiss: function () {
          setProcessing(false);
        },
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  if (missingState) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger text-center">
          No payment details found. Please start your booking again.
        </div>
        <div className="text-center">
          <button className="btn btn-primary" onClick={() => navigate("/search")}>
            Back to Search
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card shadow">
            <div className="card-body text-center p-5">
              {!processing ? (
                <>
                  <h2 className="mb-2">Complete Payment</h2>
                  {bookingReference && (
                    <p className="text-muted mb-3">Booking Reference: <strong>{bookingReference}</strong></p>
                  )}
                  <h1 className="text-success mb-2">₹{amount}</h1>
                  {fare && (
                    <p className="small text-muted mb-4">
                      Includes base fare, boarding/convenience fees and tax (server calculated)
                    </p>
                  )}
                  <p className="text-muted">Secure payment powered by Razorpay.</p>
                  <button
                    className="btn btn-success btn-lg px-5"
                    onClick={handlePayment}
                    disabled={!sdkLoaded}
                  >
                    {sdkLoaded ? "Pay Now" : "Loading Payment Gateway..."}
                  </button>
                </>
              ) : (
                <>
                  <div
                    className="spinner-border text-primary"
                    style={{ width: "4rem", height: "4rem" }}
                    role="status"
                  >
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <h3 className="mt-4">Processing Your Payment...</h3>
                  <p className="text-muted mt-3">
                    Please wait while we verify your payment and confirm your booking.
                  </p>
                  <div className="mt-4">
                    <div className="progress">
                      <div
                        className="progress-bar progress-bar-striped progress-bar-animated"
                        style={{ width: "100%" }}
                      ></div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
