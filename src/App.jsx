import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Login from './components/Login'
import Signup from './components/Signup'
import Dashboard from './components/Dashboard'
import AllJobs from './components/AllJobs'
import Profile from './components/Profile'
import ProtectedRoute from './components/ProtectedRoute'
import EmployerDashboard from './components/employer/EmployerDashboard'
import PostJob from './components/employer/PostJob'
import EmployerApplications from './components/employer/EmployerApplications'
import AdminDashboard from './components/AdminDashboard'
import AdminLogin from './components/AdminLogin'

const RootRedirect = () => {
  // Development mode: redirect to dashboard
  return <Navigate to="/dashboard" replace />
}

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/employer/signup" element={<Navigate to="/signup?role=employer" replace />} />
        
        {/* Admin routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin" loginPath="/admin/login">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Job Seeker routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute requiredRole="jobseeker">
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/jobs"
          element={
            <ProtectedRoute>
              <AllJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute requiredRole="jobseeker">
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Employer routes */}
        <Route
          path="/employer/dashboard"
          element={
            <ProtectedRoute requiredRole="employer">
              <EmployerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employer/post-job"
          element={
            <ProtectedRoute requiredRole="employer">
              <PostJob />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employer/applications"
          element={
            <ProtectedRoute requiredRole="employer">
              <EmployerApplications />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
