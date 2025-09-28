// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AddStudent from './pages/AddStudent';
import StudentDetail from './pages/StudentDetail';
import About from './pages/About';
import Login from './pages/Login';
import Layout from './components/Layout';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Layout><Dashboard /></Layout>} />
          <Route path="/add" element={<Layout><AddStudent /></Layout>} />
          <Route path="/student/:id" element={<Layout><StudentDetail /></Layout>} />
          <Route path="/about" element={<Layout><About /></Layout>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;