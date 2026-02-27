import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { updateApplicationStatus } from '../../store/jobSlice'



const EmployerApplications = () => {
  const dispatch = useDispatch()
  const auth = useSelector((s) => s.auth)
  const currentUser = auth.currentRole === 'admin' ? auth.adminUser :
                      auth.currentRole === 'employer' ? auth.employerUser :
                      auth.jobseekerUser
  // Ensure applications is an array
  const { jobs, applications = [] } = useSelector((s) => s.jobs)
  
  // Find jobs posted by this employer
  const myJobs = jobs.filter((j) => String(j.postedBy) === String(currentUser?.id))
  const myJobIds = myJobs.map(j => String(j.id))
  
  // Find applications for these jobs (handling string/number types)
  const myApplications = applications.filter(app => 
      app.jobId && myJobIds.includes(String(app.jobId))
  )

  const getJobTitle = (id) => jobs.find(j => j.id === id)?.title || 'Unknown Job'

  const handleStatusUpdate = (id, status) => {
    dispatch(updateApplicationStatus({ id, status }))
  }

  const statusColors = {
    'pending': 'bg-amber-100 text-amber-700',
    'reviewing': 'bg-blue-100 text-blue-700',
    'shortlisted': 'bg-purple-100 text-purple-700',
    'rejected': 'bg-red-100 text-red-700',
    'accepted': 'bg-emerald-100 text-emerald-700',
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-sm">JF</div>
          <span className="font-bold text-lg text-gray-900">Job Finder <span className="text-indigo-600 text-sm font-medium">Employer</span></span>
          <nav className="hidden lg:flex items-center gap-5 text-sm text-gray-600 ml-4">
            <Link to="/employer/dashboard" className="hover:text-indigo-600 font-medium transition">Dashboard</Link>
            <Link to="/employer/post-job" className="hover:text-indigo-600 font-medium transition">Post a Job</Link>
            <Link to="/employer/applications" className="text-indigo-600 font-semibold">Applications</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Applications</h1>
            <p className="text-gray-500 mt-1">Manage candidates applying to your jobs</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm text-sm font-medium text-gray-600">
             Total Candidates: <span className="text-indigo-600 font-bold ml-1">{myApplications.length}</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {myApplications.length === 0 ? (
            <div className="p-12 text-center text-gray-400">
              <div className="text-5xl mb-4">📨</div>
              <p className="font-semibold text-lg">No applications yet</p>
              <p className="text-sm mt-2">Post a job to start receiving applications, or wait for candidates.</p>
              <Link to="/employer/post-job" className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition">
                Post a Job
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-xs uppercase tracking-wide text-gray-500 font-semibold">
                    <th className="px-6 py-4">Candidate</th>
                    <th className="px-6 py-4">Applied For</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {myApplications.map((app) => (
                    <tr key={app.id} className="hover:bg-gray-50 transition group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                            {app.applicantName?.charAt(0) || 'U'}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900 text-sm">{app.applicantName || 'Unknown User'}</div>
                            <div className="text-xs text-gray-500">{app.applicantEmail}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 font-medium">
                        {getJobTitle(app.jobId)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {new Date(app.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${statusColors[app.status] || 'bg-gray-100 text-gray-600'}`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                           {app.status === 'pending' && (
                             <>
                               <button 
                                 onClick={() => handleStatusUpdate(app.id, 'reviewing')}
                                 className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50 transition"
                               >
                                 Review
                               </button>
                               <button 
                                 onClick={() => handleStatusUpdate(app.id, 'rejected')}
                                 className="px-3 py-1.5 rounded-lg border border-red-100 text-xs font-semibold text-red-600 hover:bg-red-50 transition"
                               >
                                 Reject
                               </button>
                             </>
                           )}
                           {app.status === 'reviewing' && (
                             <>
                               <button 
                                 onClick={() => handleStatusUpdate(app.id, 'shortlisted')}
                                 className="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-semibold hover:bg-indigo-100 transition"
                               >
                                 Shortlist
                               </button>
                               <button 
                                 onClick={() => handleStatusUpdate(app.id, 'rejected')}
                                 className="px-3 py-1.5 rounded-lg border border-red-100 text-xs font-semibold text-red-600 hover:bg-red-50 transition"
                               >
                                 Reject
                               </button>
                             </>
                           )}
                           {app.status === 'shortlisted' && (
                             <button 
                               onClick={() => handleStatusUpdate(app.id, 'accepted')}
                               className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition"
                             >
                               Offer Job
                             </button>
                           )}
                           {['rejected', 'accepted'].includes(app.status) && (
                             <span className="text-xs text-gray-400 italic">No actions available</span>
                           )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default EmployerApplications
