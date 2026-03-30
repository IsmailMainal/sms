import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, Layout, Mail } from 'lucide-react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

function Dashboard() {
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem('user') || '{}');
  const [activeCount, setActiveCount] = React.useState(0);

  React.useEffect(() => {
    socket.on('active_users', (count) => {
      setActiveCount(count);
    });
    return () => socket.off('active_users');
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  if (!localStorage.getItem('token')) {
    navigate('/login');
    return null;
  }

  return (
    <div className="glass-card" style={{ maxWidth: '600px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0 }}>Dashboard</h1>
        <button 
          onClick={handleLogout}
          style={{ 
            background: 'rgba(239, 68, 68, 0.1)', 
            color: '#ef4444', 
            border: 'none', 
            padding: '0.5rem 1rem', 
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontWeight: '600'
          }}
        >
          <LogOut size={18} /> Logout
        </button>
      </div>

      <div style={{ background: 'rgba(255,255,255,0.03)', padding: '2rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ width: '64px', height: '64px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={32} color="white" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{userData.email}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Account Status: <span style={{ color: '#22c55e', fontWeight: 600 }}>Verified</span></p>
          </div>
        </div>

        <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(99, 102, 241, 0.05)', border: '1px solid var(--primary)', borderRadius: '12px' }}>
            <Layout size={20} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Active Users (Live)</p>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>{activeCount}</h3>
          </div>
          <div 
            onClick={() => navigate('/email')}
            style={{ 
              padding: '1rem', 
              background: 'rgba(168, 85, 247, 0.05)', 
              border: '1px solid var(--secondary)', 
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <Mail size={20} color="var(--secondary)" style={{ marginBottom: '0.5rem' }} />
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Email Communications</p>
            <h3 style={{ fontSize: '1.1rem', color: 'var(--secondary)' }}>Go to Email Center →</h3>
          </div>
          {[2, 3].map(i => (
            <div key={i} style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '12px' }}>
              <Layout size={20} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Stat Component {i}</p>
              <h3 style={{ fontSize: '1.1rem' }}>{Math.floor(Math.random() * 1000)}</h3>
            </div>
          ))}
        </div>
      </div>

      <p style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
        Premium Dashboard v1.1 • Built with Node, React & MySQL
      </p>
    </div>
  );
}

export default Dashboard;
