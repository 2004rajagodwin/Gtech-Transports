import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axiosConfig";

const Payment = () => {

    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();

    if (!location.state) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger">
                    No payment details found.
                </div>
            </div>
        );
    }

    const {
        bookingId,
        razorpayOrderId,
        amount,
        key
    } = location.state;

    useEffect(() => {

        if (window.Razorpay) return;

        const script = document.createElement("script");

        script.src = "https://checkout.razorpay.com/v1/checkout.js";

        script.async = true;

        script.onload = () => {
            console.log("Razorpay SDK Loaded");
        };

        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };

    }, []);

    const handlePayment = () => {

        if (!window.Razorpay) {
            alert("Razorpay SDK not loaded");
            return;
        }

        const options = {

            key: key,

            amount: amount * 100,

            currency: "INR",

            name: "GT Travels",

            description: "Bus Ticket Booking",

            order_id: razorpayOrderId,

            prefill: {

                email: user?.email || ""

            },

            theme: {

                color: "#0d6efd"

            },

            handler: async function (response) {

                try {

                    const res = await api.post("/booking/confirm", {

                        bookingId,

                        paymentId: response.razorpay_payment_id,

                        orderId: razorpayOrderId,

                        signature: response.razorpay_signature

                    });

                    console.log("Booking Confirmation Response");

                    console.log(res.data);

                    navigate("/booking-confirmation", {

                        state: res.data

                    });

                } catch (err) {

                    console.error(err);

                    alert("Payment Verification Failed");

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

            <div className="card shadow">

                <div className="card-body text-center">

                    <h2>Complete Payment</h2>

                    <h3 className="text-success my-4">

                        ₹{amount}

                    </h3>

                    <button
                        className="btn btn-success btn-lg"
                        onClick={handlePayment}
                    >
                        Pay Now
                    </button>

                </div>

            </div>

        </div>

    );

};

export default Payment;