import { useState, useEffect } from 'react';
import { getEquipment, createEquipment, updateEquipment, deleteEquipment } from '../api';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';

const empty = { name:'', category:'Cardio', purchase_date:'', condition_status:'Good', last_serviced:'' };
const categories = ['Cardio','Free Weights','Strength','Flexibility','Functional','Other'];
const conditions = ['Excellent','Good','Fair','Needs Repair'];

export default function Equipment() {
  const [items, setItems]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal]   = useState(false);
  const [form, setForm]     = useState(empty);
  const [editing, setEditing] = useState(null);
  const [toast, setToast]   = useState(null);

  const load = () => getEquipment().then(r => setItems(r.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);
  const showToast = (msg, type='success') => { setToast({msg,type}); setTimeout(()=>setToast(null),3000); };

  const openEdit = (item) => {
    setForm({
      ...item,
      purchase_date: item.purchase_date?.split('T')[0] || '',
      last_serviced: item.last_serviced?.split('T')[0] || '',
    });
    setEditing(item.equipment_id);
    setModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) { await updateEquipment(editing, form); showToast('Updated!'); }
      else         { await createEquipment(form); showToast('Equipment added!'); }
      setModal(false); load();
    } catch { showToast('Error', 'error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete equipment?')) return;
    try { await deleteEquipment(id); showToast('Deleted'); load(); }
    catch { showToast('Failed', 'error'); }
  };

  const condIcon = { Excellent:'🟢', Good:'🟡', Fair:'🟠', 'Needs Repair':'🔴' };
  const badgeClass = { Excellent:'badge-good', Good:'badge-good', Fair:'badge-fair', 'Needs Repair':'badge-repair' };

  const needsRepair = items.filter(i => i.condition_status === 'Needs Repair').length;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Equipment</h1>
          <p>{items.length} items · {needsRepair > 0 && <span style={{color:'var(--danger)'}}>{needsRepair} need repair</span>}</p>
        </div>
        <button className="btn btn-primary" onClick={()=>{setForm(empty);setEditing(null);setModal(true)}}><FiPlus /> Add Equipment</button>
      </div>

      <div className="card">
        <div className="table-wrapper">
          {loading ? <div className="loading">Loading...</div> : (
            <table>
              <thead><tr><th>Name</th><th>Category</th><th>Purchase Date</th><th>Condition</th><th>Last Serviced</th><th>Actions</th></tr></thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.equipment_id}>
                    <td style={{fontWeight:600}}>{item.name}</td>
                    <td>
                      <span style={{background:'rgba(59,130,246,0.1)',color:'#3b82f6',padding:'3px 10px',borderRadius:20,fontSize:12,fontWeight:600}}>
                        {item.category}
                      </span>
                    </td>
                    <td>{item.purchase_date ? new Date(item.purchase_date).toLocaleDateString('en-IN') : '—'}</td>
                    <td><span className={`badge ${badgeClass[item.condition_status]}`}>{condIcon[item.condition_status]} {item.condition_status}</span></td>
                    <td>{item.last_serviced ? new Date(item.last_serviced).toLocaleDateString('en-IN') : '—'}</td>
                    <td>
                      <div style={{display:'flex',gap:6}}>
                        <button className="btn btn-ghost btn-sm" onClick={()=>openEdit(item)}><FiEdit2 /></button>
                        <button className="btn btn-danger btn-sm" onClick={()=>handleDelete(item.equipment_id)}><FiTrash2 /></button>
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
            <h2>{editing ? '✏️ Edit Equipment' : '🏭 Add Equipment'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group span-2"><label>Equipment Name</label><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></div>
                <div className="form-group"><label>Category</label>
                  <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
                    {categories.map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group"><label>Condition</label>
                  <select value={form.condition_status} onChange={e=>setForm({...form,condition_status:e.target.value})}>
                    {conditions.map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group"><label>Purchase Date</label><input type="date" value={form.purchase_date} onChange={e=>setForm({...form,purchase_date:e.target.value})} /></div>
                <div className="form-group"><label>Last Serviced</label><input type="date" value={form.last_serviced} onChange={e=>setForm({...form,last_serviced:e.target.value})} /></div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-ghost" onClick={()=>setModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Add Equipment'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {toast && <div className={`toast ${toast.type}`}>{toast.type==='success'?'✅':'❌'} {toast.msg}</div>}
    </div>
  );
}
