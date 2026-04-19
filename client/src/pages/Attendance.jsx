import { useState, useEffect } from 'react';
import { getAttendance, checkIn, checkOut, deleteAttendance, getMembers } from '../api';
import { FiPlus, FiLogIn, FiLogOut, FiTrash2 } from 'react-icons/fi';

export default function Attendance() {
  const [records, setRecords]   = useState([]);
  const [members, setMembers]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [modal, setModal]       = useState(false);
  const [selMember, setSelMember] = useState('');
  const [toast, setToast]       = useState(null);

  const load = async () => {
    try {
      const [a, m] = await Promise.all([getAttendance(), getMembers()]);
      setRecords(a.data); setMembers(m.data);
    } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  const showToast = (msg, type='success') => { setToast({msg,type}); setTimeout(()=>setToast(null),3000); };

  const handleCheckIn = async (e) => {
    e.preventDefault();
    if (!selMember) return;
    try { await checkIn({ member_id: selMember }); showToast('Check-in recorded!'); setModal(false); load(); }
    catch { showToast('Check-in failed', 'error'); }
  };

  const handleCheckOut = async (id) => {
    try { await checkOut(id); showToast('Check-out recorded!'); load(); }
    catch { showToast('Check-out failed', 'error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete record?')) return;
    try { await deleteAttendance(id); showToast('Deleted'); load(); }
    catch { showToast('Failed', 'error'); }
  };

  const todayCount = records.filter(r => {
    const d = new Date(r.att_date);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  }).length;

  return (
    <div>
      <div className="page-header">
        <div><h1>Attendance</h1><p>{todayCount} members checked in today</p></div>
        <button className="btn btn-primary" onClick={()=>{setSelMember('');setModal(true)}}><FiLogIn /> Check In</button>
      </div>

      <div className="card">
        <div className="table-wrapper">
          {loading ? <div className="loading">Loading...</div> : (
            <table>
              <thead><tr><th>Member</th><th>Date</th><th>Check In</th><th>Check Out</th><th>Duration</th><th>Actions</th></tr></thead>
              <tbody>
                {records.map(r => {
                  const duration = r.check_out
                    ? Math.round((new Date(r.check_out) - new Date(r.check_in)) / 60000)
                    : null;
                  return (
                    <tr key={r.attendance_id}>
                      <td>
                        <div className="member-cell">
                          <div className="avatar">{r.member_name?.[0]}</div>
                          {r.member_name}
                        </div>
                      </td>
                      <td>{new Date(r.att_date).toLocaleDateString('en-IN')}</td>
                      <td style={{color:'var(--success)'}}>🟢 {new Date(r.check_in).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</td>
                      <td>
                        {r.check_out
                          ? <span style={{color:'var(--danger)'}}>🔴 {new Date(r.check_out).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</span>
                          : <button className="btn btn-success btn-sm" onClick={()=>handleCheckOut(r.attendance_id)}><FiLogOut /> Check Out</button>
                        }
                      </td>
                      <td>{duration != null ? `${duration} min` : <span style={{color:'var(--warning)'}}>Active</span>}</td>
                      <td><button className="btn btn-danger btn-sm" onClick={()=>handleDelete(r.attendance_id)}><FiTrash2 /></button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setModal(false)}>
          <div className="modal">
            <h2>📅 Member Check-In</h2>
            <form onSubmit={handleCheckIn}>
              <div className="form-grid cols-1">
                <div className="form-group"><label>Select Member</label>
                  <select required value={selMember} onChange={e=>setSelMember(e.target.value)}>
                    <option value="">Choose a member...</option>
                    {members.filter(m=>m.status==='Active').map(m=>(
                      <option key={m.member_id} value={m.member_id}>{m.first_name} {m.last_name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div style={{fontSize:12,color:'var(--text-muted)',marginTop:10}}>
                Check-in time: <strong>{new Date().toLocaleTimeString('en-IN')}</strong>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-ghost" onClick={()=>setModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary"><FiLogIn /> Check In</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {toast && <div className={`toast ${toast.type}`}>{toast.type==='success'?'✅':'❌'} {toast.msg}</div>}
    </div>
  );
}
