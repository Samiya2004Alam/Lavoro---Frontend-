import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './Layout/DashboardLayout';

import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Login from './pages/Login'; // ✅ Add this

function App() {
  return (
    <Router>
      <Routes>
        {/* Public route */}
        <Route path="/login" element={<Login />} />

        {/* Protected routes inside layout */}
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

