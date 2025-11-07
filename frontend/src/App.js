import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import Header from './components/common/Header/Header';
import Footer from './components/common/Footer/Footer';
import Sidebar from './components/common/Sidebar/Sidebar';
import LoadingSpinner from './components/common/LoadingSpinner/LoadingSpinner';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminChildren from './pages/admin/Children';
import AdminEmployees from './pages/admin/Employees';
import AdminParents from './pages/admin/Parents';
import AdminFinance from './pages/admin/Finance';
import AdminReports from './pages/admin/Reports';

// Employee Pages
import EmployeeDashboard from './pages/employee/Dashboard';
import EmployeeMyChildren from './pages/employee/MyChildren';
import EmployeeActivities from './pages/employee/Activities';
import EmployeeSchedule from './pages/employee/Schedule';

// Parent Pages
import ParentDashboard from './pages/parent/Dashboard';
import ParentMyChild from './pages/parent/MyChild';
import ParentPayments from './pages/parent/Payments';
import ParentMessages from './pages/parent/Messages';

import './App.css';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

const AppLayout = ({ children }) => {
  const { user } = useAuth();
  
  return (
    <div className="app-layout">
      <Header />
      <div className="app-main">
        <Sidebar user={user} />
        <main className="app-content">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <div className="App">
            <Routes>
              {/* Auth Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              
              {/* Admin Routes */}
              <Route path="/admin" element={
                <ProtectedRoute requiredRole="admin">
                  <AppLayout>
                    <AdminDashboard />
                  </AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/children" element={
                <ProtectedRoute requiredRole="admin">
                  <AppLayout>
                    <AdminChildren />
                  </AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/employees" element={
                <ProtectedRoute requiredRole="admin">
                  <AppLayout>
                    <AdminEmployees />
                  </AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/parents" element={
                <ProtectedRoute requiredRole="admin">
                  <AppLayout>
                    <AdminParents />
                  </AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/finance" element={
                <ProtectedRoute requiredRole="admin">
                  <AppLayout>
                    <AdminFinance />
                  </AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/reports" element={
                <ProtectedRoute requiredRole="admin">
                  <AppLayout>
                    <AdminReports />
                  </AppLayout>
                </ProtectedRoute>
              } />

              {/* Employee Routes */}
              <Route path="/employee" element={
                <ProtectedRoute requiredRole="employee">
                  <AppLayout>
                    <EmployeeDashboard />
                  </AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/employee/children" element={
                <ProtectedRoute requiredRole="employee">
                  <AppLayout>
                    <EmployeeMyChildren />
                  </AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/employee/activities" element={
                <ProtectedRoute requiredRole="employee">
                  <AppLayout>
                    <EmployeeActivities />
                  </AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/employee/schedule" element={
                <ProtectedRoute requiredRole="employee">
                  <AppLayout>
                    <EmployeeSchedule />
                  </AppLayout>
                </ProtectedRoute>
              } />

              {/* Parent Routes */}
              <Route path="/parent" element={
                <ProtectedRoute requiredRole="parent">
                  <AppLayout>
                    <ParentDashboard />
                  </AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/parent/child" element={
                <ProtectedRoute requiredRole="parent">
                  <AppLayout>
                    <ParentMyChild />
                  </AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/parent/payments" element={
                <ProtectedRoute requiredRole="parent">
                  <AppLayout>
                    <ParentPayments />
                  </AppLayout>
                </ProtectedRoute>
              } />
              <Route path="/parent/messages" element={
                <ProtectedRoute requiredRole="parent">
                  <AppLayout>
                    <ParentMessages />
                  </AppLayout>
                </ProtectedRoute>
              } />

              {/* Default Route */}
              <Route path="/" element={<Navigate to="/parent" replace />} />
              
              {/* 404 Route */}
              <Route path="*" element={<div>404 - Page Not Found</div>} />
            </Routes>
          </div>
        </Router>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;