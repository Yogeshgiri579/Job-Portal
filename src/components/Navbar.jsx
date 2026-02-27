import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout, switchRole } from '../store/authSlice'
import { setFilters, markNotificationAsRead } from '../store/jobSlice'

const Navbar = ({ onSearch }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const auth = useSelector((s) => s.auth)
  const currentUser = auth.currentRole === 'admin' ? auth.adminUser : 
                      auth.currentRole === 'employer' ? auth.employerUser : 
                      auth.jobseekerUser
  const { applications = [], jobs = [], notifications: globalNotifications = [], readNotifications = [] } = useSelector((s) => s.jobs)
  const [query, setQuery] = useState('')
  const [showMenu, setShowMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const location = useLocation()

  // sync role with route so refresh keeps the correct user
  React.useEffect(() => {
    if (location.pathname.startsWith('/employer') && auth.employerUser) {
      if (auth.currentRole !== 'employer') dispatch(switchRole('employer'))
    } else if (location.pathname.startsWith('/admin') && auth.adminUser) {
      if (auth.currentRole !== 'admin') dispatch(switchRole('admin'))
    } else if (!location.pathname.startsWith('/employer') && !location.pathname.startsWith('/admin') && auth.jobseekerUser) {
      if (auth.currentRole !== 'jobseeker') dispatch(switchRole('jobseeker'))
    }
  }, [location.pathname, auth, dispatch])

  // Notifications logic
  const myApplications = applications.filter((app) => String(app.userId) === String(currentUser?.id))
  let myNotifications = []

  // Admin notifications: pending jobs for approval
  if (currentUser?.role === 'admin') {
    const pendingJobs = jobs.filter(j => j.status === 'pending')
    myNotifications = pendingJobs.map(job => ({
      id: job.id,
      date: job.postedAt || new Date().toISOString(),
      jobId: job.id,
      type: 'job_approval',
      message: `New job "${job.title}" from ${job.company} awaits approval`,
      status: 'pending'
    }))
  } else {
    // Job seeker and employer notifications
    myNotifications = myApplications.filter((app) => app.status !== 'pending').map(app => {
      const job = jobs.find(j => String(j.id) === String(app.jobId))
      return {
        id: app.id,
        date: app.date,
        jobId: app.jobId,
        type: 'application_update',
        message: `Your application for ${job?.title} is now ${app.status}.`,
        status: app.status
      }
    })

    // Add global notifications for new jobs
    if (currentUser?.role === 'jobseeker' || !currentUser?.role) {
      const newJobNotifs = globalNotifications.filter(n => n.type === 'new_job');
      myNotifications = [...myNotifications, ...newJobNotifs];
    }
  }

  // Sort by date descending
  myNotifications.sort((a, b) => new Date(b.date) - new Date(a.date));

  // Filter out notifications that user has officially "read"
  const unreadNotifications = myNotifications.filter(n => !readNotifications.includes(n.id))
  const unreadCount = unreadNotifications.length

  const handleNotificationClick = (id) => {
     dispatch(markNotificationAsRead(id))
  }

  const handleSearch = (e) => {
    const val = e.target.value
    setQuery(val)
    dispatch(setFilters({ query: val }))
    if (onSearch) onSearch(val)
  }

  const handleLogout = () => {
    dispatch(logout(auth.currentRole))
    navigate('/login')
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center font-bold text-sm">JF</div>
          <Link to={currentUser?.role === 'admin' ? '/admin' : currentUser?.role === 'employer' ? '/employer/dashboard' : '/dashboard'} className="font-bold text-lg text-gray-900 hidden sm:block">
            Job Finder
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-5 text-sm text-gray-600 shrink-0">
          <Link to="/jobs" className="hover:text-emerald-600 font-medium transition">Jobs</Link>
          <Link to="#" className="hover:text-emerald-600 font-medium transition">Companies</Link>
          <Link to="#" className="hover:text-emerald-600 font-medium transition">Messages</Link>
        </nav>

        <div className="flex-1 max-w-xl mx-auto">
          <div className="relative">
            <input
              value={query}
              onChange={handleSearch}
              className="w-full border border-gray-200 rounded-full px-4 py-2 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
              placeholder="Search jobs, titles, companies…"
            />
            <svg className="w-4 h-4 absolute left-3.5 top-2.5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
            </svg>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {(currentUser?.role !== 'admin' || currentUser?.role === 'admin') && (
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-full hover:bg-gray-100 transition"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

            {showNotifications && (
              <div className="absolute right-0 top-11 w-72 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                <div className="px-4 py-2 border-b border-gray-100 font-semibold text-gray-900">
                  {currentUser?.role === 'admin' ? 'Job Approvals' : 'Notifications'}
                </div>
                <div className="max-h-64 overflow-y-auto w-full">
                  {unreadNotifications.length > 0 ? (
                    unreadNotifications.map(n => (
                        <div key={n.id} onClick={() => handleNotificationClick(n.id)} className="px-4 py-3 hover:bg-gray-50 border-b border-gray-50 last:border-0 cursor-pointer text-left w-full">
                          <p className="text-sm text-gray-800 break-words">
                            {currentUser?.role === 'admin' && n.type === 'job_approval' ? (
                                <span><span className="bg-orange-100 text-orange-700 text-xs font-bold px-1.5 py-0.5 rounded-md mr-1.5">Approval</span>{n.message}</span>
                            ) : n.type === 'new_job' ? (
                                <span><span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-1.5 py-0.5 rounded-md mr-1.5">New Job</span>{n.message}</span>
                            ) : n.status === 'shortlisted' ? (
                                <span><span className="bg-purple-100 text-purple-700 text-xs font-bold px-1.5 py-0.5 rounded-md mr-1.5">Shortlisted</span>{n.message}</span>
                            ) : n.status === 'reviewing' ? (
                                <span><span className="bg-blue-100 text-blue-700 text-xs font-bold px-1.5 py-0.5 rounded-md mr-1.5">Under Review</span>{n.message}</span>
                            ) : n.status === 'accepted' ? (
                                <span><span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-1.5 py-0.5 rounded-md mr-1.5">Accepted</span>{n.message}</span>
                            ) : n.status === 'rejected' ? (
                                <span><span className="bg-red-100 text-red-700 text-xs font-bold px-1.5 py-0.5 rounded-md mr-1.5">Rejected</span>{n.message}</span>
                            ) : (
                                <span>{n.message}</span>
                            )}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">{new Date(n.date).toLocaleDateString()}</p>
                        </div>
                    ))
                  ) : (
                    <div className="px-4 py-6 text-sm text-center text-gray-500">
                      {currentUser?.role === 'admin' ? 'No jobs pending approval' : 'No new notifications'}
                    </div>
                  )}
                </div>
              </div>
            )}
            </div>
          )}

          {currentUser?.role === 'employer' && (
            <Link to="/employer/post-job" className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hidden md:inline hover:bg-indigo-700 transition">
              Post a Job
            </Link>
          )}

          {/* User avatar + dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowMenu((s) => !s)}
              className="w-9 h-9 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-bold text-sm hover:ring-2 hover:ring-emerald-400 transition"
            >
              {currentUser ? currentUser.name.charAt(0).toUpperCase() : 'U'}
            </button>
            {showMenu && (
              <div className="absolute right-0 top-11 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                {currentUser && (
                  <div className="px-4 py-2 border-b border-gray-100">
                    <div className="font-semibold text-sm text-gray-900">{currentUser.name}</div>
                    <div className="text-xs text-gray-500">{currentUser.email}</div>
                    <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${currentUser.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                        currentUser.role === 'employer' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'
                      }`}>
                      {currentUser.role === 'admin' ? 'Admin' : currentUser.role === 'employer' ? 'Employer' : 'Job Seeker'}
                    </span>
                  </div>
                )}
                {currentUser?.role === 'jobseeker' && (
                  <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition">
                    Profile
                  </Link>
                )}

                {/* role switch links if other sessions exist */}
                {auth.jobseekerUser && auth.currentRole !== 'jobseeker' && (
                  <button
                    onClick={() => { dispatch(switchRole('jobseeker')); setShowMenu(false); }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition"
                  >
                    Switch to Job Seeker
                  </button>
                )}
                {auth.employerUser && auth.currentRole !== 'employer' && (
                  <button
                    onClick={() => { dispatch(switchRole('employer')); setShowMenu(false); }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition"
                  >
                    Switch to Employer
                  </button>
                )}
                {auth.adminUser && auth.currentRole !== 'admin' && (
                  <button
                    onClick={() => { dispatch(switchRole('admin')); setShowMenu(false); }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition"
                  >
                    Switch to Admin
                  </button>
                )}

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition border-t border-gray-100"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
