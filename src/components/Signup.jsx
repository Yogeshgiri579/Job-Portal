import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { signup, clearError } from '../store/authSlice'

const Signup = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()
  const defaultRole = searchParams.get('role') || 'jobseeker'

  const auth = useSelector((s) => s.auth)
  const currentUser = auth.currentRole === 'admin' ? auth.adminUser : 
                      auth.currentRole === 'employer' ? auth.employerUser : 
                      auth.jobseekerUser
  const { error } = auth

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [role, setRole] = useState(defaultRole)
  const [localError, setLocalError] = useState('')

  // Development mode: enabled auto-redirect
  useEffect(() => {
    if (currentUser && auth.currentRole === role) {
      console.log('Signup successful, redirecting:', currentUser)
      if (currentUser.role === 'employer') navigate('/employer/dashboard')
      else navigate('/dashboard')
    }
  }, [currentUser, auth.currentRole, role, navigate])

  useEffect(() => {
    dispatch(clearError())
  }, [dispatch])

  const handleSubmit = (e) => {
    e.preventDefault()
    setLocalError('')
    if (!name || !email || !password) return setLocalError('Please fill all fields')
    if (password !== confirm) return setLocalError('Passwords do not match')
    if (password.length < 6) return setLocalError('Password must be at least 6 characters')
    dispatch(signup({ name, email, password, role }))
  }

  const displayError = localError || error

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-teal-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl overflow-hidden md:flex">
        {/* Left panel */}
        <div className="hidden md:flex md:w-1/2 flex-col justify-center items-start p-12 bg-gradient-to-br from-emerald-600 to-teal-700 text-white gap-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-xl font-bold backdrop-blur">JF</div>
            <h3 className="text-3xl font-extrabold tracking-tight">Job Finder</h3>
          </div>
          <h4 className="text-4xl font-extrabold leading-tight">Create your profile, get hired</h4>
          <p className="text-lg text-white/90 max-w-xs">A polished profile increases interview invites — make your profile recruiter-ready in minutes.</p>
          <div className="mt-4 grid gap-3 w-full">
            <div className="flex items-center gap-3 text-sm flex-wrap">
              <span className="bg-white/20 rounded-full px-3 py-1 backdrop-blur">✓ Verified employers</span>
              <span className="bg-white/20 rounded-full px-3 py-1 backdrop-blur">✓ Smart matches</span>
            </div>
            <div className="flex items-center gap-3 text-sm flex-wrap">
              <span className="bg-white/20 rounded-full px-3 py-1 backdrop-blur">✓ Free forever</span>
              <span className="bg-white/20 rounded-full px-3 py-1 backdrop-blur">✓ Instant alerts</span>
            </div>
            <div className="text-xs text-white/70 mt-2">Join 500K+ professionals already on Job Finder</div>
          </div>
        </div>

        {/* Right panel */}
        <div className="w-full md:w-1/2 p-10">
          <div className="mb-6 text-left">
            <h2 className="text-3xl font-extrabold text-gray-900">Create an account</h2>
            <p className="text-sm text-gray-500 mt-1">Join professionals who found better roles</p>
          </div>

          {/* Role toggle */}
          <div className="flex rounded-xl border border-gray-200 overflow-hidden mb-6">
            <button
              type="button"
              onClick={() => setRole('jobseeker')}
              className={`flex-1 py-2.5 text-sm font-semibold transition ${role === 'jobseeker' ? 'bg-emerald-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
            >
              Job Seeker
            </button>
            <button
              type="button"
              onClick={() => setRole('employer')}
              className={`flex-1 py-2.5 text-sm font-semibold transition ${role === 'employer' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
            >
              Employer
            </button>
          </div>

          {displayError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">{displayError}</div>
          )}

          <div className="space-y-3 mb-5">
            <button className="w-full flex items-center justify-center gap-3 border border-gray-200 rounded-xl px-4 py-3 hover:bg-gray-50 hover:shadow-sm transition text-sm font-medium">
              <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" className="w-5 h-5" />
              Continue with Google
            </button>
            <button className="w-full flex items-center justify-center gap-3 border border-gray-200 rounded-xl px-4 py-3 hover:bg-gray-50 hover:shadow-sm transition text-sm font-medium">
              <img src="https://www.svgrepo.com/show/157006/linkedin.svg" alt="LinkedIn" className="w-5 h-5" />
              Continue with LinkedIn
            </button>
          </div>

          <div className="relative my-4">
            <hr className="border-gray-200" />
            <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-white px-3 text-sm text-gray-400">or</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Full name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm transition"
                placeholder="Jane Doe"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm transition"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm transition"
                  placeholder="Min 6 chars"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Confirm</label>
                <input
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm transition"
                  placeholder="Repeat password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className={`w-full py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition text-white text-sm ${role === 'employer' ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
            >
              {role === 'employer' ? 'Create Employer Account' : 'Create Job Seeker Account'}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="text-emerald-600 font-semibold hover:underline">Sign in</Link>
          </p>
          <p className="mt-2 text-center text-sm text-gray-500">
            Are you an employer?{' '}
            <button onClick={() => setRole('employer')} className="text-indigo-600 font-semibold hover:underline">Switch to Employer</button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Signup
