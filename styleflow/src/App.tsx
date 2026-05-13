import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import NotFound from './pages/NotFound';

function App() {
  const isAuthenticated = true; 
  const userRole = 'client'; 

  return (
    <Router>
      <div className="min-h-screen bg-[#0a0a0a] text-white font-sans antialiased">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />

          <Route 
            path="/dashboard" 
            element={
              isAuthenticated && userRole === 'client' 
                ? <Dashboard /> 
                : <Navigate to="/login" />
            } 
          />

          <Route 
            path="/admin" 
            element={
              isAuthenticated && userRole === 'admin' 
                ? <AdminPanel /> 
                : <Navigate to="/login" />
            } 
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;