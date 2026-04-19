import { useState, useEffect } from 'react';
import { getWorkouts, createWorkout, updateWorkout, deleteWorkout, getMembers, getTrainers } from '../api';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';

const empty = { trainer_id:'', member_id:'', goal:'', exercises:'', start_date:'', end_date:'' };
const goals = ['Muscle Gain','Fat Loss','Cardio','Flexibility','CrossFit','Yoga','Strength','General Fitness','Weight Loss'];

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [members, setMembers]   = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [modal, setModal]       = useState(false);
  const [form, setForm]         = useState(empty);
  const [editing, setEditing]   = useState(null);
  const [toast, setToast]       = useState(null);

  const load = async () => {
    try {
      const [w, m, t] = await Promise.all([getWorkouts(), getMembers(), getTrainers()]);
      setWorkouts(w.data); setMembers(m.data); setTrainers(t.data);
    } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  const showToast = (msg, type='success') => { setToast({msg,type}); setTimeout(()=>setToast(null),3000); };

  const openEdit = (w) => {
    setForm({ ...w, start_date: w.start_date?.split('T')[0]||'', end_date: w.end_date?.split('T')[0]||'' });
    setEditing(w.workout_id); setModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) { await updateWorkout(editing, form); showToast('Updated!'); }
      else         { await createWorkout(form); showToast('Workout plan created!'); }
      setModal(false); load();
    } catch { showToast('Error', 'error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete workout plan?')) return;
    try { await deleteWorkout(id); showToast('Deleted'); load(); }
    catch { showToast('Failed', 'error'); }
  };

  const goalColor = {
    'Muscle Gain':'rgba(59,130,246,0.15)', 'Fat Loss':'rgba(239,68,68,0.1)',
    'Cardio':'rgba(245,158,11,0.15)', 'Flexibility':'rgba(139,92,246,0.15)',
    'CrossFit':'rgba(16,185,129,0.15)', 'Yoga':'rgba(6,182,212,0.15)',
    'Strength':'rgba(99,102,241,0.15)', 'Weight Loss':'rgba(239,68,68,0.1)'
  };

  return (
    <div>
      <div className="page-header">
        <div><h1>Workout Plans</h1><p>{workouts.length} plans assigned</p></div>
        <button className="btn btn-primary" onClick={()=>{setForm(empty);setEditing(null);setModal(true)}}><FiPlus /> New Plan</button>
      </div>

      <div className="card">
        <div className="table-wrapper">
          {loading ? <div className="loading">Loading...</div> : (
            <table>
              <thead><tr><th>Member</th><th>Trainer</th><th>Goal</th><th>Exercises</th><th>Period</th><th>Actions</th></tr></thead>
              <tbody>
                {workouts.map(w => (
                  <tr key={w.workout_id}>
                    <td>
                      <div className="member-cell">
                        <div className="avatar">{w.member_name?.[0]}</div>
                        {w.member_name}
                      </div>
                    </td>
                    <td>
                      <div className="member-cell">
                        <div className="avatar" style={{background:'linear-gradient(135deg,#8b5cf6,#06b6d4)',fontSize:11}}>{w.trainer_name?.[0]}</div>
                        {w.trainer_name}
                      </div>
                    </td>
                    <td>
                      <span style={{background:goalColor[w.goal]||'var(--bg-card)',padding:'4px 10px',borderRadius:20,fontSize:12,fontWeight:600}}>
                        {w.goal}
                      </span>
                    </td>
                    <td style={{maxWidth:200,color:'var(--text-secondary)',fontSize:12,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>
                      {w.exercises}
                    </td>
                    <td style={{fontSize:12,color:'var(--text-secondary)'}}>
                      {new Date(w.start_date).toLocaleDateString('en-IN')} → {new Date(w.end_date).toLocaleDateString('en-IN')}
                    </td>
                    <td>
                      <div style={{display:'flex',gap:6}}>
                        <button className="btn btn-ghost btn-sm" onClick={()=>openEdit(w)}><FiEdit2 /></button>
                        <button className="btn btn-danger btn-sm" onClick={()=>handleDelete(w.workout_id)}><FiTrash2 /></button>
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
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setModal(false)}>
          <div className="modal">
            <h2>{editing ? '✏️ Edit Workout Plan' : '💪 New Workout Plan'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group"><label>Member</label>
                  <select required value={form.member_id} onChange={e=>setForm({...form,member_id:e.target.value})}>
                    <option value="">Select member</option>
                    {members.map(m=><option key={m.member_id} value={m.member_id}>{m.first_name} {m.last_name}</option>)}
                  </select>
                </div>
                <div className="form-group"><label>Trainer</label>
                  <select required value={form.trainer_id} onChange={e=>setForm({...form,trainer_id:e.target.value})}>
                    <option value="">Select trainer</option>
                    {trainers.map(t=><option key={t.trainer_id} value={t.trainer_id}>{t.first_name} {t.last_name}</option>)}
                  </select>
                </div>
                <div className="form-group span-2"><label>Goal</label>
                  <select required value={form.goal} onChange={e=>setForm({...form,goal:e.target.value})}>
                    <option value="">Select goal</option>
                    {goals.map(g=><option key={g}>{g}</option>)}
                  </select>
                </div>
                <div className="form-group span-2">
                  <label>Exercises</label>
                  <textarea rows={3} placeholder="e.g. Bench Press x3, Squats x4, Pull-ups x3..." value={form.exercises} onChange={e=>setForm({...form,exercises:e.target.value})} style={{resize:'vertical'}} />
                </div>
                <div className="form-group"><label>Start Date</label><input type="date" required value={form.start_date} onChange={e=>setForm({...form,start_date:e.target.value})} /></div>
                <div className="form-group"><label>End Date</label><input type="date" required value={form.end_date} onChange={e=>setForm({...form,end_date:e.target.value})} /></div>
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
