import { NavLink, useLocation } from 'react-router-dom';
import { FiHome, FiUsers, FiUser, FiCreditCard, FiCalendar, FiTool, FiZap, FiTag } from 'react-icons/fi';
import { GiWeightLiftingUp } from 'react-icons/gi';

const navItems = [
  { label: 'Overview', path: '/', icon: <FiHome /> },
  { label: 'Members', path: '/members', icon: <FiUsers /> },
  { label: 'Trainers', path: '/trainers', icon: <FiUser /> },
  { label: 'Memberships', path: '/memberships', icon: <FiTag /> },
  { label: 'Enrollments', path: '/enrollments', icon: <FiZap /> },
  { label: 'Payments', path: '/payments', icon: <FiCreditCard /> },
  { label: 'Attendance', path: '/attendance', icon: <FiCalendar /> },
  { label: 'Equipment', path: '/equipment', icon: <FiTool /> },
  { label: 'Workout Plans', path: '/workouts', icon: <GiWeightLiftingUp /> },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">🏋️</div>
        <div>
          <h2>GymPro</h2>
          <span>Management System</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <span className="sidebar-section-label">Main</span>
        {navItems.slice(0, 1).map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}

        <span className="sidebar-section-label">Management</span>
        {navItems.slice(1).map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        Gym Memebership Tracker
      </div>
    </aside>
  );
}
