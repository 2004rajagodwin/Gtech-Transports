import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";

const CouponManagement = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [form, setForm] = useState({
    code: "", description: "", discountType: "PERCENTAGE", discountValue: "",
    minimumBookingAmount: 0, maximumDiscount: "", startDate: "", expiryDate: "",
    usageLimit: "", perUserLimit: 1, active: true,
  });
  const [editingId, setEditingId] = useState(null);

  const loadCoupons = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/coupons", { params: { search, page, size: 20 } });
      setCoupons(res.data.content || []);
      setTotalPages(res.data.totalPages || 0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadCoupons(); }, [page]);

  const resetForm = () => {
    setForm({
      code: "", description: "", discountType: "PERCENTAGE", discountValue: "",
      minimumBookingAmount: 0, maximumDiscount: "", startDate: "", expiryDate: "",
      usageLimit: "", perUserLimit: 1, active: true,
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      discountValue: Number(form.discountValue),
      minimumBookingAmount: Number(form.minimumBookingAmount) || 0,
      maximumDiscount: form.maximumDiscount ? Number(form.maximumDiscount) : null,
      usageLimit: form.usageLimit ? Number(form.usageLimit) : null,
      perUserLimit: Number(form.perUserLimit) || 1,
    };
    if (editingId) {
      await api.put(`/admin/coupons/${editingId}`, payload);
    } else {
      await api.post("/admin/coupons", payload);
    }
    resetForm();
    loadCoupons();
  };

  const editCoupon = (coupon) => {
    setEditingId(coupon.id);
    setForm({
      code: coupon.code,
      description: coupon.description || "",
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      minimumBookingAmount: coupon.minimumBookingAmount,
      maximumDiscount: coupon.maximumDiscount || "",
      startDate: coupon.startDate,
      expiryDate: coupon.expiryDate,
      usageLimit: coupon.usageLimit || "",
      perUserLimit: coupon.perUserLimit,
      active: coupon.active,
    });
  };

  const toggleStatus = async (id, active) => {
    await api.patch(`/admin/coupons/${id}/status`, { active: !active });
    loadCoupons();
  };

  return (
    <div>
      <h2 className="mb-4">Coupon Management</h2>

      <form className="card mb-4" onSubmit={handleSubmit}>
        <div className="card-body row g-2">
          <div className="col-md-2"><input className="form-control" placeholder="Code" required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} /></div>
          <div className="col-md-3"><input className="form-control" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <div className="col-md-2">
            <select className="form-select" value={form.discountType} onChange={(e) => setForm({ ...form, discountType: e.target.value })}>
              <option value="PERCENTAGE">Percentage</option>
              <option value="FIXED">Fixed</option>
            </select>
          </div>
          <div className="col-md-2"><input className="form-control" type="number" placeholder="Value" required value={form.discountValue} onChange={(e) => setForm({ ...form, discountValue: e.target.value })} /></div>
          <div className="col-md-2"><input className="form-control" type="date" required value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></div>
          <div className="col-md-2"><input className="form-control" type="date" required value={form.expiryDate} onChange={(e) => setForm({ ...form, expiryDate: e.target.value })} /></div>
          <div className="col-md-2"><input className="form-control" type="number" placeholder="Min Amount" value={form.minimumBookingAmount} onChange={(e) => setForm({ ...form, minimumBookingAmount: e.target.value })} /></div>
          <div className="col-md-2"><input className="form-control" type="number" placeholder="Max Discount" value={form.maximumDiscount} onChange={(e) => setForm({ ...form, maximumDiscount: e.target.value })} /></div>
          <div className="col-md-2"><input className="form-control" type="number" placeholder="Usage Limit" value={form.usageLimit} onChange={(e) => setForm({ ...form, usageLimit: e.target.value })} /></div>
          <div className="col-md-2"><input className="form-control" type="number" placeholder="Per User" value={form.perUserLimit} onChange={(e) => setForm({ ...form, perUserLimit: e.target.value })} /></div>
          <div className="col-md-4 d-flex gap-2">
            <button type="submit" className="btn btn-primary">{editingId ? "Update" : "Create"}</button>
            {editingId && <button type="button" className="btn btn-secondary" onClick={resetForm}>Cancel</button>}
          </div>
        </div>
      </form>

      <div className="card">
        <div className="card-body table-responsive">
          <table className="table table-hover">
            <thead><tr><th>Code</th><th>Type</th><th>Value</th><th>Used</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {loading ? <tr><td colSpan="6">Loading...</td></tr> : coupons.map((c) => (
                <tr key={c.id}>
                  <td><strong>{c.code}</strong><div className="small text-muted">{c.description}</div></td>
                  <td>{c.discountType}</td>
                  <td>{c.discountValue}</td>
                  <td>{c.usedCount}{c.usageLimit ? ` / ${c.usageLimit}` : ""}</td>
                  <td><span className={`badge ${c.active ? "bg-success" : "bg-secondary"}`}>{c.active ? "Active" : "Inactive"}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => editCoupon(c)}>Edit</button>
                    <button className="btn btn-sm btn-outline-warning" onClick={() => toggleStatus(c.id, c.active)}>
                      {c.active ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CouponManagement;
