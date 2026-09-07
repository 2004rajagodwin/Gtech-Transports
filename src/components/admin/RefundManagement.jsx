import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";

const RefundManagement = () => {
  const [refunds, setRefunds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pnr, setPnr] = useState("");
  const [reference, setReference] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const loadRefunds = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/refunds", {
        params: { pnr: pnr || undefined, reference: reference || undefined, status: status || undefined, page, size: 20 },
      });
      setRefunds(res.data.content || []);
      setTotalPages(res.data.totalPages || 0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadRefunds(); }, [page]);

  return (
    <div>
      <h2 className="mb-4">Refund Management</h2>
      <form className="card mb-4" onSubmit={(e) => { e.preventDefault(); setPage(0); loadRefunds(); }}>
        <div className="card-body row g-2">
          <div className="col-md-3"><input className="form-control" placeholder="PNR" value={pnr} onChange={(e) => setPnr(e.target.value)} /></div>
          <div className="col-md-3"><input className="form-control" placeholder="Refund Reference" value={reference} onChange={(e) => setReference(e.target.value)} /></div>
          <div className="col-md-2">
            <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All Statuses</option>
              {["PENDING", "PROCESSING", "COMPLETED", "FAILED"].map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="col-md-2"><button className="btn btn-primary w-100" type="submit">Search</button></div>
        </div>
      </form>

      <div className="card table-responsive">
        <table className="table table-hover mb-0">
          <thead><tr><th>Reference</th><th>PNR</th><th>Amount</th><th>Status</th><th>Created</th></tr></thead>
          <tbody>
            {loading ? <tr><td colSpan="5">Loading...</td></tr> : refunds.map((r) => (
              <tr key={r.id}>
                <td>{r.refundReference}</td>
                <td>{r.pnr}</td>
                <td>₹{r.amount}</td>
                <td><span className="badge bg-secondary">{r.status}</span></td>
                <td>{r.createdAt ? new Date(r.createdAt).toLocaleString("en-IN") : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RefundManagement;
