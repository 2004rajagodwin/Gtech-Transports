import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";

const PaymentManagement = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pnr, setPnr] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(0);

  const loadPayments = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/payments", {
        params: { pnr: pnr || undefined, status: status || undefined, page, size: 20 },
      });
      setPayments(res.data.content || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadPayments(); }, [page]);

  return (
    <div>
      <h2 className="mb-4">Payment Management</h2>
      <form className="card mb-4" onSubmit={(e) => { e.preventDefault(); setPage(0); loadPayments(); }}>
        <div className="card-body row g-2">
          <div className="col-md-3"><input className="form-control" placeholder="PNR" value={pnr} onChange={(e) => setPnr(e.target.value)} /></div>
          <div className="col-md-3">
            <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All Statuses</option>
              {["PAID", "REFUND_PENDING", "REFUNDED", "REFUND_FAILED"].map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="col-md-2"><button className="btn btn-primary w-100" type="submit">Search</button></div>
        </div>
      </form>

      <div className="card table-responsive">
        <table className="table table-hover mb-0">
          <thead><tr><th>Payment ID</th><th>PNR</th><th>Customer</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>
            {loading ? <tr><td colSpan="6">Loading...</td></tr> : payments.map((p) => (
              <tr key={p.bookingId}>
                <td className="small">{p.paymentId || "-"}</td>
                <td>{p.pnr}</td>
                <td>{p.customerName}</td>
                <td>₹{p.amount}</td>
                <td>{p.paymentStatus}</td>
                <td>{p.createdAt ? new Date(p.createdAt).toLocaleString("en-IN") : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentManagement;
