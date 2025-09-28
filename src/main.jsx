import React from 'react';

import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";

ReactDOM.createRoot(document.getElementById('root')).render(
  <>
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/" element={<App />} />
      </Routes>
    </Router>
    
    {/* <React.StrictMode>
      <App />
    </React.StrictMode>
   */}
  </>
);
