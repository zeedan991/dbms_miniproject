import { useState, useEffect } from 'react';
import { getEnrollments, createEnrollment, updateEnrollment, deleteEnrollment, getMembers, getTrainers, getPlans } from '../api';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

const empty = { member_id:'', plan_id:'', trainer_id:'', start_date:'', end_date:'' };

export default function Enrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [members,  setMembers]  = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [plans,    setPlans]    = useState([]);
  const [loading, setLoading]   = useState(true);
  const [modal, setModal]       = useState(false);
  const [form, setForm]         = useState(empty);
  const [toast, setToast]       = useState(null);

  const load = async () => {
    try {
      const [e, m, t, p] = await Promise.all([getEnrollments(), getMembers(), getTrainers(), getPlans()]);
      setEnrollments(e.data); setMembers(m.data); setTrainers(t.data); setPlans(p.data);
    } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  const showToast = (msg, type='success') => { setToast({msg,type}); setTimeout(()=>setToast(null),3000); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { await createEnrollment(form); showToast('Enrollment created!'); setModal(false); load(); }
    catch { showToast('Error creating enrollment', 'error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete enrollment?')) return;
    try { await deleteEnrollment(id); showToast('Deleted'); load(); }
    catch { showToast('Delete failed', 'error'); }
  };

  return (
    <div>
      <div className="page-header">
        <div><h1>Enrollments</h1><p>{enrollments.length} enrollments total</p></div>
        <button className="btn btn-primary" onClick={()=>{setForm(empty);setModal(true)}}><FiPlus /> New Enrollment</button>
      </div>

      <div className="card">
        <div className="table-wrapper">
          {loading ? <div className="loading">Loading...</div> : (
            <table>
              <thead><tr><th>Member</th><th>Plan</th><th>Price</th><th>Trainer</th><th>Start</th><th>End</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {enrollments.map(e => (
                  <tr key={e.enrollment_id}>
                    <td>
                      <div className="member-cell">
                        <div className="avatar">{e.member_name?.[0]}</div>
                        <div>
                          <div style={{fontWeight:600}}>{e.member_name}</div>
                          <div style={{fontSize:11,color:'var(--text-muted)'}}>{e.member_email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{e.plan_name}</td>
                    <td style={{color:'var(--success)',fontWeight:700}}>₹{Number(e.price).toLocaleString()}</td>
                    <td>{e.trainer_name||<span style={{color:'var(--text-muted)'}}>Unassigned</span>}</td>
                    <td>{new Date(e.start_date).toLocaleDateString('en-IN')}</td>
                    <td>{new Date(e.end_date).toLocaleDateString('en-IN')}</td>
                    <td><span className={`badge badge-${e.status?.toLowerCase()}`}>{e.status}</span></td>
                    <td><button className="btn btn-danger btn-sm" onClick={()=>handleDelete(e.enrollment_id)}><FiTrash2 /></button></td>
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
            <h2>➕ New Enrollment</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group span-2"><label>Member</label>
                  <select required value={form.member_id} onChange={e=>setForm({...form,member_id:e.target.value})}>
                    <option value="">Select member</option>
                    {members.map(m=><option key={m.member_id} value={m.member_id}>{m.first_name} {m.last_name}</option>)}
                  </select>
                </div>
                <div className="form-group span-2"><label>Plan</label>
                  <select required value={form.plan_id} onChange={e=>setForm({...form,plan_id:e.target.value})}>
                    <option value="">Select plan</option>
                    {plans.map(p=><option key={p.plan_id} value={p.plan_id}>{p.plan_name} — ₹{p.price} ({p.duration_months}m)</option>)}
                  </select>
                </div>
                <div className="form-group span-2"><label>Trainer (optional)</label>
                  <select value={form.trainer_id} onChange={e=>setForm({...form,trainer_id:e.target.value})}>
                    <option value="">No trainer</option>
                    {trainers.map(t=><option key={t.trainer_id} value={t.trainer_id}>{t.first_name} {t.last_name} — {t.specialization}</option>)}
                  </select>
                </div>
                <div className="form-group"><label>Start Date</label><input type="date" required value={form.start_date} onChange={e=>setForm({...form,start_date:e.target.value})} /></div>
                <div className="form-group"><label>End Date</label><input type="date" required value={form.end_date} onChange={e=>setForm({...form,end_date:e.target.value})} /></div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-ghost" onClick={()=>setModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Enroll</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {toast && <div className={`toast ${toast.type}`}>{toast.type==='success'?'✅':'❌'} {toast.msg}</div>}
    </div>
  );
}
