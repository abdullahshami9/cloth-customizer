import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Onboarding from './components/Onboarding';
import Playground from './components/Playground';
import AvatarView from './components/AvatarView';

function App() {
  // Simple auth state for demo purposes. In a real app, use Context/Redux and localStorage check.
  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/onboarding"
          element={isAuthenticated ? <Onboarding /> : <Navigate to="/login" />}
        />
        <Route
          path="/playground"
          element={isAuthenticated ? <Playground /> : <Navigate to="/login" />}
        />
        <Route
          path="/avatar"
          element={isAuthenticated ? <AvatarView /> : <Navigate to="/login" />}
        />

        {/* Default Route */}
        <Route path="/" element={<Navigate to={isAuthenticated ? "/playground" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;
