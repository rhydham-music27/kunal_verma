import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import VideoPlayer from './pages/VideoPlayer';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Login isRegisterDefault={true} />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/watch/:id" element={<VideoPlayer />} />
      </Routes>
    </Router>
  );
}

export default App;
