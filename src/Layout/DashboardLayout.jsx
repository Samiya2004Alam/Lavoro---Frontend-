import React from 'react';
import { Link } from 'react-router-dom';

const DashboardLayout = ({ children }) => {
  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <aside style={{
        width: '220px',
        backgroundColor: '#1f1f1f',
        padding: '1rem',
        color: '#f5f5f5'
      }}>
        <h2 style={{ marginBottom: '2rem' }}>Lavoro</h2>
        <nav>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li>
              <Link to="/" style={{ color: '#f5f5f5', textDecoration: 'none' }}>Dashboard</Link>
            </li>
            <li>
              <Link to="/tasks" style={{ color: '#f5f5f5', textDecoration: 'none' }}>Tasks</Link>
            </li>
          </ul>
        </nav>
      </aside>

      <main style={{
        flex: 1,
        padding: '2rem',
        backgroundColor: '#121212',
        color: '#f5f5f5'
      }}>
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
