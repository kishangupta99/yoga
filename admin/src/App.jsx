import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './components/AdminLayout';
import Login from './pages/Login';
import Analytics from './pages/Analytics';
import UserManagement from './pages/UserManagement';
import Financials from './pages/Financials';
import LiveClasses from './pages/LiveClasses';
// import BatchTimings from './pages/BatchTimings';
import Resources from './pages/Resources';
import FAQs from './pages/FAQs';

// In a real app, this would be based on authentication state
const isAdminAuthenticated = true; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Protected Admin Routes */}
        <Route 
          path="/" 
          element={isAdminAuthenticated ? <AdminLayout /> : <Navigate to="/login" />}
        >
          <Route index element={<Navigate to="/analytics" />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="financials" element={<Financials />} />
          <Route path="live-classes" element={<LiveClasses />} />
          {/* <Route path="batch-timings" element={<BatchTimings />} /> */}
          <Route path="resources" element={<Resources />} />
          <Route path="faqs" element={<FAQs />} />
        </Route>
        
        {/* Fallback route */}
        <Route path="*" element={<Navigate to={isAdminAuthenticated ? "/" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;