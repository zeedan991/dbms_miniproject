import { useState, useEffect } from 'react';
import { getPayments, createPayment, deletePayment, getMembers, getEnrollments } from '../api';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

const empty = { member_id:'', enrollment_id:'', amount:'', payment_date:'', payment_method:'Cash', status:'Paid' };

export default function Payments() {
  const [payments, setPayments]     = useState([]);
  const [members,  setMembers]      = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [modal, setModal]           = useState(false);
  const [form, setForm]             = useState(empty);
  const [toast, setToast]           = useState(null);

  const load = async () => {
    try {
      const [p, m, e] = await Promise.all([getPayments(), getMembers(), getEnrollments()]);
      setPayments(p.data); setMembers(m.data); setEnrollments(e.data);
    } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  const showToast = (msg, type='success') => { setToast({msg,type}); setTimeout(()=>setToast(null),3000); };

  const filteredEnrl = enrollments.filter(e => e.member_id == form.member_id);
  const totalRevenue = payments.filter(p=>p.status==='Paid').reduce((s,p)=>s+Number(p.amount),0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { await createPayment(form); showToast('Payment recorded!'); setModal(false); load(); }
    catch { showToast('Error', 'error'); }
  };
  const handleDelete = async (id) => {
    if (!confirm('Delete payment?')) return;
    try { await deletePayment(id); showToast('Deleted'); load(); }
    catch { showToast('Failed', 'error'); }
  };

  const methodIcon = { Cash:'💵', Card:'💳', UPI:'📱', 'Bank Transfer':'🏦' };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Payments</h1>
          <p>Total collected: <strong style={{color:'var(--success)'}}>₹{totalRevenue.toLocaleString()}</strong></p>
        </div>
        <button className="btn btn-primary" onClick={()=>{setForm(empty);setModal(true)}}><FiPlus /> Record Payment</button>
      </div>

      <div className="card">
        <div className="table-wrapper">
          {loading ? <div className="loading">Loading...</div> : (
            <table>
              <thead><tr><th>Member</th><th>Plan</th><th>Amount</th><th>Method</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {payments.map(p => (
                  <tr key={p.payment_id}>
                    <td>
                      <div className="member-cell">
                        <div className="avatar">{p.member_name?.[0]}</div>
                        {p.member_name}
                      </div>
                    </td>
                    <td>{p.plan_name}</td>
                    <td style={{color:'var(--success)',fontWeight:700,fontSize:15}}>₹{Number(p.amount).toLocaleString()}</td>
                    <td>{methodIcon[p.payment_method]} {p.payment_method}</td>
                    <td>{new Date(p.payment_date).toLocaleDateString('en-IN')}</td>
                    <td><span className={`badge badge-${p.status?.toLowerCase()}`}>{p.status}</span></td>
                    <td><button className="btn btn-danger btn-sm" onClick={()=>handleDelete(p.payment_id)}><FiTrash2 /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setModal(false)}>
          <div className="modal">
            <h2>💳 Record Payment</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group span-2"><label>Member</label>
                  <select required value={form.member_id} onChange={e=>setForm({...form,member_id:e.target.value,enrollment_id:''})}>
                    <option value="">Select member</option>
                    {members.map(m=><option key={m.member_id} value={m.member_id}>{m.first_name} {m.last_name}</option>)}
                  </select>
                </div>
                <div className="form-group span-2"><label>Enrollment</label>
                  <select required value={form.enrollment_id} onChange={e=>setForm({...form,enrollment_id:e.target.value})}>
                    <option value="">Select enrollment</option>
                    {filteredEnrl.map(e=><option key={e.enrollment_id} value={e.enrollment_id}>{e.plan_name} — {new Date(e.start_date).toLocaleDateString('en-IN')}</option>)}
                  </select>
                </div>
                <div className="form-group"><label>Amount (₹)</label><input type="number" required value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} /></div>
                <div className="form-group"><label>Date</label><input type="date" required value={form.payment_date} onChange={e=>setForm({...form,payment_date:e.target.value})} /></div>
                <div className="form-group"><label>Method</label>
                  <select value={form.payment_method} onChange={e=>setForm({...form,payment_method:e.target.value})}>
                    <option>Cash</option><option>Card</option><option>UPI</option><option>Bank Transfer</option>
                  </select>
                </div>
                <div className="form-group"><label>Status</label>
                  <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
                    <option>Paid</option><option>Pending</option><option>Failed</option>
                  </select>
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-ghost" onClick={()=>setModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Record Payment</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {toast && <div className={`toast ${toast.type}`}>{toast.type==='success'?'✅':'❌'} {toast.msg}</div>}
    </div>
  );
}
