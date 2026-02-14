import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ChatbotWidget from './components/ChatbotWidget';
import './styles/App.css';

function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function App() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  
  // Hide chatbot on login and register pages
  const showChatbot = isAuthenticated && location.pathname !== '/login' && location.pathname !== '/register';

  return (
    <div className="app">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
      {showChatbot && <ChatbotWidget />}
    </div>
  );
}

export default App;
