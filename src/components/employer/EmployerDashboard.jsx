import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout, switchRole } from '../../store/authSlice'
import { deleteJob } from '../../store/jobSlice'

const StatCard = ({ label, value, icon, color }) => (
  <div className={`bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4`}>
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${color}`}>{icon}</div>
    <div>
      <div className="text-2xl font-extrabold text-gray-900">{value}</div>
      <div className="text-sm text-gray-500">{label}</div>
    </div>
  </div>
)

const EmployerDashboard = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const auth = useSelector((s) => s.auth)
  const currentUser = auth.currentRole === 'admin' ? auth.adminUser : 
                      auth.currentRole === 'employer' ? auth.employerUser : 
                      auth.jobseekerUser
  const { jobs, applications = [], jobViews = {} } = useSelector((s) => s.jobs)
  const [showMenu, setShowMenu] = useState(false)

  // if we hit this page and an employer session exists, ensure currentRole is employer
  React.useEffect(() => {
    if (auth.currentRole !== 'employer' && auth.employerUser) {
      dispatch(switchRole('employer'))
    }
  }, [auth.currentRole, auth.employerUser, dispatch])

  const myJobs = jobs.filter((j) => String(j.postedBy) === String(currentUser?.id))
  const myJobIds = myJobs.map(j => String(j.id))
  
  // Robust filtering handling string/number ID mismatches
  const allMyApplications = applications.filter(app => 
    app.jobId && myJobIds.includes(String(app.jobId))
  )
  
  // Filter to show only pending applications
  const myApplications = allMyApplications.filter(app => app.status === 'pending')
  // Count all applications (excluding review and accepted for pending count)
  const totalApplications = myApplications.length

  let totalViews = 0
  myJobIds.forEach(id => {
    if (jobViews[id]) totalViews += jobViews[id]
  })

  const handleLogout = () => {
    dispatch(logout(auth.currentRole))
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Employer Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-sm">JF</div>
            <span className="font-bold text-lg text-gray-900 hidden sm:block">Job Finder <span className="text-indigo-600 text-sm font-medium">Employer</span></span>
          </div>

          <nav className="hidden lg:flex items-center gap-5 text-sm text-gray-600">
            <Link to="/employer/dashboard" className="hover:text-indigo-600 font-medium transition">Dashboard</Link>
            <Link to="/employer/post-job" className="hover:text-indigo-600 font-medium transition">Post a Job</Link>
            <Link to="/employer/applications" className="hover:text-indigo-600 font-medium transition">Applications</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/employer/post-job"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow transition hidden md:inline-flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Post a Job
            </Link>
            <div className="relative">
              <button
                onClick={() => setShowMenu((s) => !s)}
                className="w-9 h-9 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-sm hover:ring-2 hover:ring-indigo-400 transition"
              >
                {currentUser?.name?.charAt(0)?.toUpperCase() || 'E'}
              </button>
              {showMenu && (
                <div className="absolute right-0 top-11 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <div className="font-semibold text-sm text-gray-900">{currentUser?.name}</div>
                    <div className="text-xs text-gray-500">{currentUser?.email}</div>
                    <span className="text-xs px-2 py-0.5 rounded-full mt-1 inline-block bg-indigo-100 text-indigo-700">Employer</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
                  >
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">
            Welcome back, {currentUser?.name?.split(' ')[0] || 'Employer'} 👋
          </h1>
          <p className="text-gray-500 mt-1">Here's what's happening with your job postings today.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Jobs Posted" value={myJobs.length} icon="📋" color="bg-indigo-50" />
          <StatCard label="Total Applications" value={totalApplications} icon="👥" color="bg-emerald-50" />
          <StatCard label="Active Listings" value={myJobs.length} icon="✅" color="bg-amber-50" />
          <StatCard label="Job Views" value={totalViews} icon="👁️" color="bg-purple-50" />
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Link
            to="/employer/post-job"
            className="bg-gradient-to-br from-indigo-600 to-indigo-700 text-white rounded-2xl p-6 flex items-center gap-4 hover:shadow-lg transition group"
          >
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">📝</div>
            <div>
              <div className="font-bold text-lg">Post a New Job</div>
              <div className="text-indigo-200 text-sm">Reach 10,000+ candidates</div>
            </div>
          </Link>
          <Link
            to="/employer/applications"
            className="bg-white rounded-2xl p-6 flex items-center gap-4 border border-gray-100 shadow-sm hover:shadow-md transition"
          >
            <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-2xl">📨</div>
            <div>
              <div className="font-bold text-lg text-gray-900">View Applications</div>
              <div className="text-gray-500 text-sm">{totalApplications} pending review</div>
            </div>
          </Link>
          <div className="bg-white rounded-2xl p-6 flex items-center gap-4 border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-2xl">📊</div>
            <div>
              <div className="font-bold text-lg text-gray-900">Analytics</div>
              <div className="text-gray-500 text-sm">Coming soon</div>
            </div>
          </div>
        </div>

        {/* Pending Applications */}
        {myApplications.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Pending Applications</h2>
              <p className="text-sm text-gray-500 mt-1">{myApplications.length} candidate(s) waiting for your review</p>
            </div>
            <div className="divide-y divide-gray-50">
              {myApplications.map((app) => {
                const job = jobs.find(j => String(j.id) === String(app.jobId))
                return (
                  <div key={app.id} className="p-6 hover:bg-gray-50 transition">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-12 h-12 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-lg shrink-0">
                          {app.applicantName?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900">{app.applicantName || 'Unknown User'}</h3>
                          <p className="text-sm text-gray-500">{app.applicantEmail}</p>
                          <p className="text-sm text-gray-600 mt-1">
                            Applied for: <span className="font-medium text-indigo-600">{job?.title || 'Unknown Job'}</span>
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            Applied on {new Date(app.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => alert(`View profile for ${app.applicantName}`)}
                          className="px-3 py-1.5 rounded-lg border border-indigo-100 text-indigo-600 text-xs font-semibold hover:bg-indigo-50 transition"
                        >
                          View Resume
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* My Job Listings */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">My Job Listings</h2>
            <Link to="/employer/post-job" className="text-sm text-indigo-600 font-semibold hover:underline">+ Add new</Link>
          </div>

          {myJobs.length === 0 ? (
            <div className="p-12 text-center text-gray-400">
              <div className="text-5xl mb-4">📋</div>
              <p className="font-semibold text-lg">No jobs posted yet</p>
              <p className="text-sm mt-2">Post your first job to start receiving applications</p>
              <Link
                to="/employer/post-job"
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition"
              >
                Post a Job
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {myJobs.map((job) => (
                <div key={job.id} className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-gray-50 transition">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-700 font-bold text-sm">
                      {job.company?.charAt(0) || 'C'}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{job.title}</div>
                      <div className="text-sm text-gray-500">{job.location} • {job.type}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-emerald-600 font-medium">{job.salary}</span>
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">Active</span>
                    <button
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); dispatch(deleteJob(job.id)) }}
                      className="text-xs text-red-500 hover:text-red-700 transition px-2 py-1 rounded hover:bg-red-50"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tips */}
        <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100">
          <h3 className="font-bold text-gray-900 mb-3">💡 Tips to attract top talent</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2"><span className="text-indigo-500 mt-0.5">✓</span> Add a detailed job description with responsibilities and requirements</li>
            <li className="flex items-start gap-2"><span className="text-indigo-500 mt-0.5">✓</span> Include salary range — listings with salary get 3x more applications</li>
            <li className="flex items-start gap-2"><span className="text-indigo-500 mt-0.5">✓</span> Respond to applications within 48 hours to improve candidate experience</li>
          </ul>
        </div>
      </main>
    </div>
  )
}

export default EmployerDashboard
