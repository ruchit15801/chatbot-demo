import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getAnalytics } from '../services/chatService';
import '../styles/Dashboard.css';

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState({ totalMessages: 0, sessions: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    setLoading(true);
    setError('');
    const result = await getAnalytics();
    
    if (result.success) {
      setAnalytics(result.data);
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Chatbot Dashboard</h1>
          <div className="header-actions">
            <span className="user-email">{user?.email}</span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="welcome-section">
            <h2>Welcome back, {user?.email?.split('@')[0]}!</h2>
            <p>Monitor your chatbot performance and analytics</p>
          </div>

          {error && (
            <div className="error-banner">
              {error}
              <button onClick={loadAnalytics}>Retry</button>
            </div>
          )}

          <div className="analytics-grid">
            <div className="analytics-card">
              <div className="analytics-icon">💬</div>
              <div className="analytics-content">
                <h3>Total Messages</h3>
                <p className="analytics-value">
                  {loading ? 'Loading...' : analytics.totalMessages.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="analytics-card">
              <div className="analytics-icon">👥</div>
              <div className="analytics-content">
                <h3>Total Sessions</h3>
                <p className="analytics-value">
                  {loading ? 'Loading...' : analytics.sessions.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="info-section">
            <h3>Chatbot Widget</h3>
            <p>The chatbot widget is active and available on this page. Try it out by clicking the chat button in the bottom-right corner!</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
