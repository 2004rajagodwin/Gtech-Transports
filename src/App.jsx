import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./components/common/Navbar";
import ProtectedRoute from "./components/common/ProtectedRoute";

// ================= Authentication =================
import CustomerLogin from "./components/auth/CustomerLogin";
import AdminLogin from "./components/auth/AdminLogin";
import OperatorLogin from "./components/auth/OperatorLogin";
import Register from "./components/auth/Register";
import ForgotPassword from "./components/auth/ForgotPassword";
import GoogleCallback from "./components/auth/GoogleCallback";
import VerifyEmail from "./components/auth/VerifyEmail";
import ResetPassword from "./components/auth/ResetPassword";

// ================= Customer =================
import SearchBus from "./components/customer/SearchBus";
import BusList from "./components/customer/BusList";
import BusDetails from "./components/customer/BusDetails";
import SeatLayout from "./components/customer/SeatLayout";
import Checkout from "./components/customer/Checkout";
import Payment from "./components/customer/Payment";
import BookingConfirmation from "./components/customer/BookingConfirmation";
import MyBookings from "./components/customer/MyBookings";
import BookingDetails from "./components/customer/BookingDetails";
import TicketView from "./components/customer/TicketView";

// ================= Operator =================
import OperatorLayout from "./components/operator/OperatorLayout";
import OperatorDashboard from "./components/operator/Dashboard";
import ManageBuses from "./components/operator/ManageBuses";
import ManageSchedules from "./components/operator/ManageSchedules";
import PassengerList from "./components/operator/PassengerList";

import OperatorBoardingPoints from "./components/operator/OperatorBoardingPoints";
import OperatorDroppingPoints from "./components/operator/OperatorDroppingPoints";

// ================= Admin =================
import AdminLayout from "./components/admin/AdminLayout";
import Dashboard from "./components/admin/Dashboard";
import ManageUsers from "./components/admin/ManageUsers";
import CreateOperator from "./components/admin/CreateOperator";
import Reports from "./components/admin/Reports";
import BusManagement from "./components/admin/BusManagement";
import RouteManagement from "./components/admin/RouteManagement";
import ScheduleManagement from "./components/admin/ScheduleManagement";
import BoardingManagement from "./components/admin/BoardingManagement";
import DroppingManagement from "./components/admin/DroppingManagement";
import AdminPassengerList from "./components/admin/PassengerList";
import CouponManagement from "./components/admin/CouponManagement";
import RefundManagement from "./components/admin/RefundManagement";
import PaymentManagement from "./components/admin/PaymentManagement";
import RefundStatus from "./components/customer/RefundStatus";

function App() {
  const location = useLocation();

  const hideNavbar =
    ["/login", "/admin/login", "/operator/login", "/register", "/forgot-password", "/reset-password", "/verify-email", "/auth/google/callback"].includes(location.pathname) ||
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/operator");
  return (
    <>
      {!hideNavbar && <Navbar />}

      <div className="container-fluid p-0">
        <Routes>
          {/* ================= Default ================= */}

          <Route path="/" element={<Navigate to="/search" replace />} />

          {/* ================= Authentication ================= */}

          <Route path="/login" element={<CustomerLogin />} />

          <Route path="/admin/login" element={<AdminLogin />} />

          <Route path="/operator/login" element={<OperatorLogin />} />

          <Route path="/register" element={<Register />} />

          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route path="/reset-password" element={<ResetPassword />} />

          <Route path="/verify-email" element={<VerifyEmail />} />

          <Route path="/auth/google/callback" element={<GoogleCallback />} />

          {/* ================= Customer ================= */}

          <Route path="/search" element={<SearchBus />} />

          <Route path="/bus-list" element={<BusList />} />

          <Route path="/bus/:id" element={<BusDetails />} />

          <Route path="/select-seats/:scheduleId" element={<SeatLayout />} />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute role="CUSTOMER">
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/payment"
            element={
              <ProtectedRoute role="CUSTOMER">
                <Payment />
              </ProtectedRoute>
            }
          />

          <Route
            path="/booking-confirmation"
            element={
              <ProtectedRoute role="CUSTOMER">
                <BookingConfirmation />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-bookings/:bookingId/refund"
            element={
              <ProtectedRoute role="CUSTOMER">
                <RefundStatus />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-bookings/:bookingId"
            element={
              <ProtectedRoute role="CUSTOMER">
                <BookingDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute role="CUSTOMER">
                <MyBookings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ticket/:bookingId"
            element={
              <ProtectedRoute role="CUSTOMER">
                <TicketView />
              </ProtectedRoute>
            }
          />

          {/* ================= Operator ================= */}

          <Route
            path="/operator/dashboard"
            element={
              <ProtectedRoute role="OPERATOR">
                <OperatorLayout>
                  <OperatorDashboard />
                </OperatorLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/operator/buses"
            element={
              <ProtectedRoute role="OPERATOR">
                <OperatorLayout>
                  <ManageBuses />
                </OperatorLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/operator/schedules"
            element={
              <ProtectedRoute role="OPERATOR">
                <OperatorLayout>
                  <ManageSchedules />
                </OperatorLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/operator/passengers"
            element={
              <ProtectedRoute role="OPERATOR">
                <OperatorLayout>
                  <PassengerList />
                </OperatorLayout>
              </ProtectedRoute>
            }
          />

          <Route
  path="/operator/boarding-points"
  element={
    <ProtectedRoute role="OPERATOR">
      <OperatorLayout>
        <OperatorBoardingPoints />
      </OperatorLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/operator/dropping-points"
  element={
    <ProtectedRoute role="OPERATOR">
      <OperatorLayout>
        <OperatorDroppingPoints />
      </OperatorLayout>
    </ProtectedRoute>
  }
/>

          {/* ================= Admin ================= */}

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminLayout>
                  <Dashboard />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/passengers"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminLayout>
                  <AdminPassengerList />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminLayout>
                  <ManageUsers />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/create-operator"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminLayout>
                  <CreateOperator />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/buses"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminLayout>
                  <BusManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/routes"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminLayout>
                  <RouteManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/schedules"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminLayout>
                  <ScheduleManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/boarding-points"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminLayout>
                  <BoardingManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/dropping-points"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminLayout>
                  <DroppingManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/coupons"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminLayout>
                  <CouponManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/refunds"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminLayout>
                  <RefundManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/payments"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminLayout>
                  <PaymentManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/reports"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminLayout>
                  <Reports />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          {/* ================= 404 ================= */}

          <Route
            path="*"
            element={
              <div className="container text-center mt-5">
                <h1>404</h1>
                <h4>Page Not Found</h4>
              </div>
            }
          />
        </Routes>
      </div>
    </>
  );
}

export default App;
