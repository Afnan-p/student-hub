// frontend/src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import FieldDetail from './pages/FieldDetail';
import Profile from './pages/Profile';
import Bookmarks from './pages/Bookmarks';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/field/:fieldName" element={<FieldDetail />} />
             <Route path="/profile" element={<Profile />} />
               <Route path="/bookmarks" element={<Bookmarks />} />
            {/* Add these routes later */}
            {/* <Route path="/profile" element={<Profile />} />
            <Route path="/bookmarks" element={<Bookmarks />} /> */}
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;