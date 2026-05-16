import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Rooms from './pages/Rooms';

const Layout = ({ children }) => (
  <div className="flex h-screen overflow-hidden bg-dark-bg">
    <Sidebar />
    <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
      {/* Subtle background glow for the whole app */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/10 blur-[120px] rounded-full pointer-events-none z-0"></div>
      <Navbar />
      <main className="flex-1 overflow-x-hidden overflow-y-auto relative z-10">
        {children}
      </main>
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
          <Route path="/rooms" element={<ProtectedRoute><Layout><Rooms /></Layout></ProtectedRoute>} />
          {/* Add more routes here as pages are built */}
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
