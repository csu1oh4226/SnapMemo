import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Memos from './pages/Memos';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/memos"
            element={
              <PrivateRoute>
                <Memos />
              </PrivateRoute>
            }
          />
          <Route path="/" element={<Navigate to="/memos" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
