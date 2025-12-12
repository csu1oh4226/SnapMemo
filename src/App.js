import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Memos from './pages/Memos';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/memos" element={<Memos />} />
        <Route path="/" element={<Navigate to="/memos" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
