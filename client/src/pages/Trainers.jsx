import { useState, useEffect } from 'react';
import { getTrainers, createTrainer, updateTrainer, deleteTrainer } from '../api';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';

const empty = { first_name:'', last_name:'', email:'', phone:'', specialization:'', experience_yrs:0, salary:'' };

export default function Trainers() {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [modal, setModal]       = useState(false);
  const [form, setForm]         = useState(empty);
  const [editing, setEditing]   = useState(null);
  const [search, setSearch]     = useState('');
  const [toast, setToast]       = useState(null);

  const load = () => getTrainers().then(r => setTrainers(r.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const showToast = (msg, type='success') => { setToast({ msg, type }); setTimeout(() => setToast(null), 3000); };

  const openAdd  = () => { setForm(empty); setEditing(null); setModal(true); };
  const openEdit = (t) => { setForm(t); setEditing(t.trainer_id); setModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) { await updateTrainer(editing, form); showToast('Trainer updated!'); }
      else         { await createTrainer(form);           showToast('Trainer added!'); }
      setModal(false); load();
    } catch { showToast('Something went wrong', 'error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this trainer?')) return;
    try { await deleteTrainer(id); showToast('Trainer deleted'); load(); }
    catch { showToast('Delete failed', 'error'); }
  };

  const filtered = trainers.filter(t =>
    `${t.first_name} ${t.last_name} ${t.specialization}`.toLowerCase().includes(search.toLowerCase())
  );

  const specs = ['Weight Training','Yoga & Flexibility','Cardio & HIIT','Nutrition Planning','CrossFit','Pilates','Zumba','Boxing'];

  return (
    <div>
      <div className="page-header">
        <div><h1>Trainers</h1><p>{trainers.length} trainers on staff</p></div>
        <div className="search-bar">
          <div style={{ position:'relative' }}>
            <FiSearch style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)', fontSize:14 }} />
            <input className="search-input" style={{ paddingLeft:32 }} placeholder="Search trainers..." value={search} onChange={e=>setSearch(e.target.value)} />
          </div>
          <button className="btn btn-primary" onClick={openAdd}><FiPlus /> Add Trainer</button>
        </div>
      </div>

      <div className="card">
        <div className="table-wrapper">
          {loading ? <div className="loading">Loading...</div> : (
            <table>
              <thead>
                <tr><th>Trainer</th><th>Specialization</th><th>Experience</th><th>Salary</th><th>Members</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map(t => (
                  <tr key={t.trainer_id}>
                    <td>
                      <div className="member-cell">
                        <div className="avatar" style={{ background:'linear-gradient(135deg,#8b5cf6,#06b6d4)' }}>{t.first_name[0]}{t.last_name[0]}</div>
                        <div>
                          <div style={{ fontWeight:600 }}>{t.first_name} {t.last_name}</div>
                          <div style={{ fontSize:11, color:'var(--text-muted)' }}>{t.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{t.specialization}</td>
                    <td>{t.experience_yrs} yrs</td>
                    <td>₹{Number(t.salary).toLocaleString()}</td>
                    <td><span style={{ background:'rgba(59,130,246,0.12)', color:'#3b82f6', padding:'3px 10px', borderRadius:20, fontSize:12, fontWeight:600 }}>{t.members_assigned}</span></td>
                    <td><span className={`badge badge-${t.status?.toLowerCase()}`}>{t.status}</span></td>
                    <td>
                      <div style={{ display:'flex', gap:6 }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => openEdit(t)}><FiEdit2 /></button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(t.trainer_id)}><FiTrash2 /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e => e.target===e.currentTarget && setModal(false)}>
          <div className="modal">
            <h2>{editing ? '✏️ Edit Trainer' : '➕ Add Trainer'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group"><label>First Name</label><input required value={form.first_name} onChange={e=>setForm({...form,first_name:e.target.value})} /></div>
                <div className="form-group"><label>Last Name</label><input required value={form.last_name} onChange={e=>setForm({...form,last_name:e.target.value})} /></div>
                <div className="form-group"><label>Email</label><input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
                <div className="form-group"><label>Phone</label><input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} /></div>
                <div className="form-group"><label>Specialization</label>
                  <select value={form.specialization} onChange={e=>setForm({...form,specialization:e.target.value})}>
                    {specs.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group"><label>Experience (years)</label><input type="number" min="0" value={form.experience_yrs} onChange={e=>setForm({...form,experience_yrs:e.target.value})} /></div>
                <div className="form-group"><label>Salary (₹)</label><input type="number" required value={form.salary} onChange={e=>setForm({...form,salary:e.target.value})} /></div>
                {editing && <div className="form-group"><label>Status</label>
                  <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
                    <option>Active</option><option>Inactive</option>
                  </select>
                </div>}
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-ghost" onClick={()=>setModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Add Trainer'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {toast && <div className={`toast ${toast.type}`}>{toast.type==='success'?'✅':'❌'} {toast.msg}</div>}
    </div>
  );
}
