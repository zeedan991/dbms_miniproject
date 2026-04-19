import { useState, useEffect } from 'react';
import { getMembers, createMember, updateMember, deleteMember } from '../api';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';

const empty = { first_name:'', last_name:'', email:'', phone:'', dob:'', gender:'Male', address:'' };

export default function Members() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal]     = useState(false);
  const [form, setForm]       = useState(empty);
  const [editing, setEditing] = useState(null);
  const [search, setSearch]   = useState('');
  const [toast, setToast]     = useState(null);

  const load = () => getMembers().then(r => setMembers(r.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const showToast = (msg, type='success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const openAdd  = () => { setForm(empty); setEditing(null); setModal(true); };
  const openEdit = (m) => {
    // MySQL returns dates as Date objects OR strings — handle both safely
    const formatDate = (d) => {
      if (!d) return '';
      try { return new Date(d).toISOString().split('T')[0]; } catch { return ''; }
    };
    setForm({
      first_name: m.first_name || '',
      last_name:  m.last_name  || '',
      email:      m.email      || '',
      phone:      m.phone      || '',
      dob:        formatDate(m.dob),
      gender:     m.gender     || 'Male',
      address:    m.address    || '',
      status:     m.status     || 'Active',
    });
    setEditing(m.member_id);
    setModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) { await updateMember(editing, form); showToast('Member updated!'); }
      else         { await createMember(form);           showToast('Member added!'); }
      setModal(false); load();
    } catch { showToast('Something went wrong', 'error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this member?')) return;
    try { await deleteMember(id); showToast('Member deleted'); load(); }
    catch { showToast('Delete failed', 'error'); }
  };

  const filtered = members.filter(m =>
    `${m.first_name} ${m.last_name} ${m.email}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="page-header">
        <div><h1>Members</h1><p>{members.length} total members registered</p></div>
        <div className="search-bar">
          <div style={{ position:'relative' }}>
            <FiSearch style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)', fontSize:14 }} />
            <input className="search-input" style={{ paddingLeft:32 }} placeholder="Search members..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <button className="btn btn-primary" onClick={openAdd}><FiPlus /> Add Member</button>
        </div>
      </div>

      <div className="card">
        <div className="table-wrapper">
          {loading ? <div className="loading">Loading...</div> : (
            <table>
              <thead>
                <tr><th>Member</th><th>Phone</th><th>Gender</th><th>Join Date</th><th>Plan</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={7}><div className="empty-state"><div className="empty-icon">👥</div><p>No members found</p></div></td></tr>
                ) : filtered.map(m => (
                  <tr key={m.member_id}>
                    <td>
                      <div className="member-cell">
                        <div className="avatar">{m.first_name[0]}{m.last_name[0]}</div>
                        <div>
                          <div style={{ fontWeight:600 }}>{m.first_name} {m.last_name}</div>
                          <div style={{ fontSize:11, color:'var(--text-muted)' }}>{m.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{m.phone}</td>
                    <td>{m.gender}</td>
                    <td>{m.join_date ? new Date(m.join_date).toLocaleDateString('en-IN') : '-'}</td>
                    <td>{m.plan_name || <span style={{ color:'var(--text-muted)' }}>None</span>}</td>
                    <td><span className={`badge badge-${m.status?.toLowerCase()}`}>{m.status}</span></td>
                    <td>
                      <div style={{ display:'flex', gap:6 }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => openEdit(m)}><FiEdit2 /></button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(m.member_id)}><FiTrash2 /></button>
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
            <h2>{editing ? '✏️ Edit Member' : '➕ Add Member'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group"><label>First Name</label><input required value={form.first_name} onChange={e=>setForm({...form,first_name:e.target.value})} /></div>
                <div className="form-group"><label>Last Name</label><input required value={form.last_name} onChange={e=>setForm({...form,last_name:e.target.value})} /></div>
                <div className="form-group"><label>Email</label><input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
                <div className="form-group"><label>Phone</label><input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} /></div>
                <div className="form-group"><label>Date of Birth</label><input type="date" value={form.dob} onChange={e=>setForm({...form,dob:e.target.value})} /></div>
                <div className="form-group"><label>Gender</label>
                  <select value={form.gender} onChange={e=>setForm({...form,gender:e.target.value})}>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
                {editing && <div className="form-group"><label>Status</label>
                  <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
                    <option>Active</option><option>Inactive</option><option>Suspended</option>
                  </select>
                </div>}
                <div className="form-group span-2"><label>Address</label><input value={form.address} onChange={e=>setForm({...form,address:e.target.value})} /></div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-ghost" onClick={()=>setModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Add Member'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && <div className={`toast ${toast.type}`}>{toast.type==='success'?'✅':'❌'} {toast.msg}</div>}
    </div>
  );
}
