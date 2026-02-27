import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { login, clearError } from '../store/authSlice'

const AdminLogin = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const auth = useSelector((s) => s.auth)
  const currentUser = auth.currentRole === 'admin' ? auth.adminUser : 
                      auth.currentRole === 'employer' ? auth.employerUser : 
                      auth.jobseekerUser
  const { error } = auth

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Development mode: disabled auto-redirect
  useEffect(() => {
    if (auth.currentRole === 'admin' && auth.adminUser) {
      console.log('Admin login successful:', auth.adminUser)
      navigate('/admin')
    } else if (currentUser && auth.currentRole !== 'admin') {
         if (currentUser.role === 'employer') navigate('/employer/dashboard')
         else navigate('/dashboard')
    }
  }, [currentUser, auth.currentRole, auth.adminUser, navigate])

  useEffect(() => {
    dispatch(clearError())
  }, [dispatch])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !password) return
    dispatch(login({ email, password, role: 'admin' }))
  }

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Decoration Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative flex-col justify-between p-16 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center opacity-20 filter grayscale mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 opacity-90"></div>
        
        <div className="relative z-10">
           <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center text-xl font-bold shadow-lg shadow-indigo-500/30 mb-6">
             JF
           </div>
           <h1 className="text-4xl font-extrabold tracking-tight mb-2">Admin Console</h1>
           <p className="text-slate-400 text-lg">Manage current jobs, candidates, and platform statistics.</p>
        </div>
        
        <div className="relative z-10 text-xs text-slate-500 font-medium">
          © 2024 Job Finder Inc. Internal System.
        </div>
      </div>

      {/* Right Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Sign in to your account</h2>
            <p className="text-sm text-gray-500 mt-2">Please enter your admin credentials to continue</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm flex items-start gap-3">
               <svg className="w-5 h-5 shrink-0 mt-0.5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
               <div>
                 <span className="font-semibold block">Authentication Error</span>
                 {error}
               </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition text-sm bg-gray-50/50 focus:bg-white"
                  placeholder="admin@jobfinder.com"
                  required
                />
                <svg className="w-5 h-5 text-gray-400 absolute left-3.5 top-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold text-gray-700">Password</label>
                <a href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">Forgot password?</a>
              </div>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition text-sm bg-gray-50/50 focus:bg-white"
                  placeholder="••••••••••••"
                  required
                />
                <svg className="w-5 h-5 text-gray-400 absolute left-3.5 top-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition transform hover:-translate-y-0.5 text-sm flex items-center justify-center gap-2"
            >
              Sign In
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </form>
          
           <div className="mt-8 pt-6 border-t border-gray-100 text-center">
              <Link to="/" className="text-gray-400 hover:text-gray-600 text-xs font-medium flex items-center justify-center gap-1 transition group">
                  <svg className="w-3 h-3 group-hover:-translate-x-0.5 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Return to main site
              </Link>
           </div>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin
