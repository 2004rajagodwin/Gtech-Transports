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

  if (!location.state) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger text-center">
          No payment details found.
        </div>
      </div>
    );
  }

  const { bookingId, razorpayOrderId, amount, key } = location.state;

  useEffect(() => {
    if (window.Razorpay) {
      setSdkLoaded(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;

    script.onload = () => {
      console.log("Razorpay SDK Loaded");
      setSdkLoaded(true);
    };

    script.onerror = () => {
      alert("Unable to load Razorpay SDK.");
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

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
        contact: user?.phone || ""
      },

      theme: {
        color: "#0d6efd"
      },

      handler: async function (response) {
        setProcessing(true);

        try {
          const res = await api.post("/booking/confirm", {
            bookingId,
            paymentId: response.razorpay_payment_id,
            orderId: razorpayOrderId,
            signature: response.razorpay_signature
          });

          navigate("/booking-confirmation", {
            state: res.data
          });

        } catch (err) {
          console.error(err);
          setProcessing(false);
          alert("Payment verification failed. Please contact support.");
        }
      },

      modal: {
        ondismiss: function () {
          console.log("Payment Cancelled");
        }
      }
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-lg-6">

          <div className="card shadow">

            <div className="card-body text-center p-5">

              {!processing ? (
                <>
                  <h2 className="mb-4">
                    Complete Payment
                  </h2>

                  <h1 className="text-success mb-4">
                    ₹{amount}
                  </h1>

                  <p className="text-muted">
                    Secure payment powered by Razorpay.
                  </p>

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
                    style={{
                      width: "4rem",
                      height: "4rem"
                    }}
                    role="status"
                  >
                    <span className="visually-hidden">
                      Loading...
                    </span>
                  </div>

                  <h3 className="mt-4">
                    Processing Your Payment...
                  </h3>

                  <p className="text-muted mt-3">
                    Please wait while we verify your payment,
                    confirm your booking, generate your ticket,
                    and send your confirmation email.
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