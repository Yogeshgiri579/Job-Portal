import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import { getCurrentUser } from '../store/authSlice'

const ProtectedRoute = ({ children, requiredRole, loginPath = '/login' }) => {
  const auth = useSelector((s) => s.auth)
  const currentUser = useSelector(getCurrentUser)
  const { currentRole } = auth

  // If no role is required, just check if user is logged in
  if (!requiredRole) {
    if (!currentUser) {
      return <Navigate to={loginPath} replace />
    }
    return children
  }

  // Check if user is logged in and has the required role
  if (!currentUser || currentRole !== requiredRole) {
    // Determine the appropriate login path based on required role
    let redirectPath = loginPath
    if (requiredRole === 'admin') {
      redirectPath = '/admin/login'
    }
    return <Navigate to={redirectPath} replace />
  }

  return children
}

export default ProtectedRoute
