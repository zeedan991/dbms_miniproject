import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard   from './pages/Dashboard';
import Members     from './pages/Members';
import Trainers    from './pages/Trainers';
import Memberships from './pages/Memberships';
import Enrollments from './pages/Enrollments';
import Payments    from './pages/Payments';
import Attendance  from './pages/Attendance';
import Equipment   from './pages/Equipment';
import Workouts    from './pages/Workouts';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/"            element={<Dashboard />} />
            <Route path="/members"     element={<Members />} />
            <Route path="/trainers"    element={<Trainers />} />
            <Route path="/memberships" element={<Memberships />} />
            <Route path="/enrollments" element={<Enrollments />} />
            <Route path="/payments"    element={<Payments />} />
            <Route path="/attendance"  element={<Attendance />} />
            <Route path="/equipment"   element={<Equipment />} />
            <Route path="/workouts"    element={<Workouts />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
