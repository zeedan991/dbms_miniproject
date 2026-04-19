import { useState, useEffect } from 'react';
import { getDashboard } from '../api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#3b82f6','#06b6d4','#8b5cf6','#10b981'];

const StatCard = ({ icon, label, value, color }) => (
  <div className="stat-card">
    <div className="stat-icon" style={{ background: color }}>{icon}</div>
    <div className="stat-value">{value}</div>
    <div className="stat-label">{label}</div>
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div style={{ background:'#1e1e2e', border:'1px solid rgba(255,255,255,0.1)', borderRadius:8, padding:'10px 14px', fontSize:12 }}>
      <p style={{ color:'#94a3b8', marginBottom:4 }}>{label}</p>
      <p style={{ color:'#3b82f6', fontWeight:700 }}>₹{Number(payload[0].value).toLocaleString()}</p>
    </div>
  );
  return null;
};

export default function Dashboard() {
  const [data, setData]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard()
      .then(r => setData(r.data))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">⚡ Loading dashboard...</div>;
  if (!data)   return <div className="loading">⚠️ Could not connect to server. Make sure the backend is running.</div>;

  const { stats, monthlyRevenue, planDistribution, recentActivity } = data;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening at GymPro today.</p>
        </div>
        <div style={{ fontSize:12, color:'var(--text-muted)' }}>
          {new Date().toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}
        </div>
      </div>

      <div className="stats-grid">
        <StatCard icon="👥" label="Active Members"     value={stats.activeMembers}     color="rgba(59,130,246,0.2)" />
        <StatCard icon="🏋️" label="Active Trainers"    value={stats.activeTrainers}    color="rgba(6,182,212,0.2)" />
        <StatCard icon="📋" label="Active Enrollments" value={stats.activeEnrollments} color="rgba(139,92,246,0.2)" />
        <StatCard icon="💰" label="Total Revenue"      value={`₹${Number(stats.totalRevenue||0).toLocaleString()}`} color="rgba(16,185,129,0.2)" />
        <StatCard icon="📅" label="Today's Attendance" value={stats.todayAttendance}   color="rgba(245,158,11,0.2)" />
      </div>

      <div className="charts-grid">
        <div className="card">
          <div className="card-header"><h2>📈 Monthly Revenue</h2></div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyRevenue} barSize={28}>
              <XAxis dataKey="month" tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false} tickFormatter={v=>`₹${v/1000}k`} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill:'rgba(255,255,255,0.03)' }} />
              <Bar dataKey="revenue" fill="url(#barGrad)" radius={[6,6,0,0]} />
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header"><h2>🎯 Plan Distribution</h2></div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={planDistribution} dataKey="count" nameKey="plan_name" cx="50%" cy="50%" outerRadius={80} innerRadius={40}>
                {planDistribution.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(v, n) => [v, n]} contentStyle={{ background:'#1e1e2e', border:'1px solid rgba(255,255,255,0.1)', borderRadius:8, fontSize:12 }} />
              <Legend iconSize={10} wrapperStyle={{ fontSize:12, color:'#94a3b8' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><h2>🕐 Recent Enrollments</h2></div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Member</th><th>Plan</th><th>Start Date</th><th>Status</th></tr></thead>
            <tbody>
              {recentActivity.map((r, i) => (
                <tr key={i}>
                  <td><div className="member-cell"><div className="avatar">{r.name[0]}</div>{r.name}</div></td>
                  <td>{r.plan_name}</td>
                  <td>{new Date(r.start_date).toLocaleDateString('en-IN')}</td>
                  <td><span className={`badge badge-${r.status.toLowerCase()}`}>{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
