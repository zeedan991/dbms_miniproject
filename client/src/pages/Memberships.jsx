import { useState, useEffect } from 'react';
import { getPlans, createPlan, updatePlan, deletePlan } from '../api';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';

const empty = { plan_name:'', duration_months:'', price:'', shift:'Both', description:'' };

export default function Memberships() {
  const [plans, setPlans]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal]   = useState(false);
  const [form, setForm]     = useState(empty);
  const [editing, setEditing] = useState(null);
  const [toast, setToast]   = useState(null);

  const load = () => getPlans().then(r => setPlans(r.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);
  const showToast = (msg, type='success') => { setToast({msg,type}); setTimeout(()=>setToast(null),3000); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) { await updatePlan(editing, form); showToast('Plan updated!'); }
      else         { await createPlan(form); showToast('Plan created!'); }
      setModal(false); load();
    } catch { showToast('Error', 'error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this plan?')) return;
    try { await deletePlan(id); showToast('Plan deleted'); load(); }
    catch { showToast('Cannot delete — members enrolled', 'error'); }
  };

  const colors = { Basic:'rgba(99,179,237,0.15)', Standard:'rgba(139,92,246,0.15)', Premium:'rgba(16,185,129,0.15)', Annual:'rgba(245,158,11,0.15)' };
  const borders = { Basic:'#63b3ed', Standard:'#8b5cf6', Premium:'#10b981', Annual:'#f59e0b' };

  return (
    <div>
      <div className="page-header">
        <div><h1>Membership Plans</h1><p>Manage gym subscription packages</p></div>
        <button className="btn btn-primary" onClick={()=>{setForm(empty);setEditing(null);setModal(true)}}><FiPlus /> Add Plan</button>
      </div>

      {loading ? <div className="loading">Loading...</div> : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:16, marginBottom:24 }}>
          {plans.map(p => (
            <div key={p.plan_id} style={{
              background: colors[p.plan_name] || 'var(--bg-card)',
              border: `1px solid ${borders[p.plan_name] || 'var(--border)'}30`,
              borderRadius: 'var(--radius-lg)', padding:24,
              display:'flex', flexDirection:'column', gap:12
            }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                <div>
                  <div style={{ fontSize:12, fontWeight:600, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.05em' }}>Package</div>
                  <div style={{ fontSize:22, fontWeight:800, color:'var(--text-primary)', marginTop:2 }}>{p.plan_name}</div>
                </div>
                <div style={{ display:'flex', gap:6 }}>
                  <button className="btn btn-ghost btn-sm" onClick={()=>{setForm({...p});setEditing(p.plan_id);setModal(true)}}><FiEdit2 /></button>
                  <button className="btn btn-danger btn-sm" onClick={()=>handleDelete(p.plan_id)}><FiTrash2 /></button>
                </div>
              </div>
              <div style={{ fontSize:30, fontWeight:900, color: borders[p.plan_name] || 'var(--accent)' }}>
                ₹{Number(p.price).toLocaleString()}
              </div>
              <div style={{ fontSize:13, color:'var(--text-secondary)' }}>
                <div>⏱ {p.duration_months} month{p.duration_months>1?'s':''}</div>
                <div>🕐 {p.shift} shift</div>
              </div>
              <div style={{ fontSize:12, color:'var(--text-muted)', borderTop:'1px solid rgba(255,255,255,0.06)', paddingTop:10 }}>
                {p.description}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card">
        <div className="card-header"><h2>All Plans</h2></div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Plan</th><th>Duration</th><th>Price</th><th>Shift</th><th>Description</th><th>Actions</th></tr></thead>
            <tbody>
              {plans.map(p => (
                <tr key={p.plan_id}>
                  <td style={{ fontWeight:600 }}>{p.plan_name}</td>
                  <td>{p.duration_months} months</td>
                  <td style={{ color:'var(--success)', fontWeight:700 }}>₹{Number(p.price).toLocaleString()}</td>
                  <td><span className={`badge badge-${p.shift?.toLowerCase()}`}>{p.shift}</span></td>
                  <td style={{ color:'var(--text-muted)', fontSize:12 }}>{p.description}</td>
                  <td>
                    <div style={{ display:'flex', gap:6 }}>
                      <button className="btn btn-ghost btn-sm" onClick={()=>{setForm({...p});setEditing(p.plan_id);setModal(true)}}><FiEdit2 /></button>
                      <button className="btn btn-danger btn-sm" onClick={()=>handleDelete(p.plan_id)}><FiTrash2 /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setModal(false)}>
          <div className="modal">
            <h2>{editing ? '✏️ Edit Plan' : '➕ New Plan'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group span-2"><label>Plan Name</label><input required value={form.plan_name} onChange={e=>setForm({...form,plan_name:e.target.value})} /></div>
                <div className="form-group"><label>Duration (months)</label><input type="number" min="1" required value={form.duration_months} onChange={e=>setForm({...form,duration_months:e.target.value})} /></div>
                <div className="form-group"><label>Price (₹)</label><input type="number" min="0" required value={form.price} onChange={e=>setForm({...form,price:e.target.value})} /></div>
                <div className="form-group span-2"><label>Shift</label>
                  <select value={form.shift} onChange={e=>setForm({...form,shift:e.target.value})}>
                    <option>Morning</option><option>Evening</option><option>Both</option>
                  </select>
                </div>
                <div className="form-group span-2"><label>Description</label><input value={form.description} onChange={e=>setForm({...form,description:e.target.value})} /></div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-ghost" onClick={()=>setModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Create Plan'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {toast && <div className={`toast ${toast.type}`}>{toast.type==='success'?'✅':'❌'} {toast.msg}</div>}
    </div>
  );
}
