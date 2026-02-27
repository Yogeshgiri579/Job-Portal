import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Navbar from './Navbar'
import { approveJob, rejectJob } from '../store/jobSlice'
import { switchRole } from '../store/authSlice'

const AdminDashboard = () => {
  const auth = useSelector((state) => state.auth)
  const { users } = auth
  const { jobs } = useSelector((state) => state.jobs)
  const [filter, setFilter] = useState('')

  // ensure currentRole is admin when on admin panel
  const dispatch = useDispatch()
  React.useEffect(() => {
    if (auth.currentRole !== 'admin' && auth.adminUser) {
      dispatch(switchRole('admin'))
    }
  }, [auth.currentRole, auth.adminUser, dispatch])

  // Calculate stats
  // Note: jobs are not directly linked to requests in current slice, but we treat all jobs as listings
  const companiesCount = users.filter((u) => u.role === 'employer').length
  const seekersCount = users.filter((u) => u.role === 'jobseeker').length
  const jobListingsCount = jobs.length
  
  // Mock data for contests
  const contestsCount = 12

  // Filter pending jobs for approval
  const filteredJobs = jobs.filter((j) => 
    (j.title.toLowerCase().includes(filter.toLowerCase()) || 
    j.company.toLowerCase().includes(filter.toLowerCase())) &&
    j.status === 'pending'
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Admin Dashboard</h1>
          <p className="text-gray-500 mt-2">Overview of platform activity and management</p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
           <StatCard 
             title="Registered Companies" 
             count={companiesCount} 
             icon={<CompanyIcon />}
             color="indigo" 
           />
           <StatCard 
             title="Total Job Seekers" 
             count={seekersCount} 
             icon={<UserIcon />}
             color="emerald" 
           />
           <StatCard 
             title="Job Listings" 
             count={jobListingsCount} 
             icon={<BriefcaseIcon />}
             color="blue" 
           />
           <StatCard 
             title="Contests & Events" 
             count={contestsCount} 
             icon={<TrophyIcon />}
             color="purple" 
           />
        </div>

        {/* Job Listings Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Job Listing Requests</h2>
                  <p className="text-sm text-gray-500 mt-1">Manage and review job postings</p>
                </div>
                <div className="relative w-full md:w-auto">
                  <input 
                      placeholder="Search jobs..." 
                      className="w-full md:w-64 border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                  />
                  <svg className="w-4 h-4 absolute left-3.5 top-3 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                  </svg>
                </div>
            </div>
            
            <div className="divide-y divide-gray-100">
                {filteredJobs.length > 0 ? (
                  filteredJobs.map((job) => (
                      <div key={job.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition group">
                          <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-xl font-bold text-gray-500">
                                {job.company.charAt(0)}
                              </div>
                              <div>
                                  <h3 className="font-semibold text-gray-900 group-hover:text-emerald-600 transition">{job.title}</h3>
                                  <p className="text-sm text-gray-500">{job.company} • {job.location}</p>
                              </div>
                          </div>
                          
                          <div className="flex items-center gap-3">
                             <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-amber-100 text-amber-700">Pending</span>
                             <button
                               onClick={() => dispatch(approveJob(job.id))}
                               className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition"
                             >
                               Approve
                             </button>
                             <button
                               onClick={() => dispatch(rejectJob(job.id))}
                               className="px-3 py-1.5 rounded-lg border border-red-100 text-xs font-semibold text-red-600 hover:bg-red-50 transition"
                             >
                               Reject
                             </button>
                          </div>
                      </div>
                  ))
                ) : (
                  <div className="p-12 text-center">
                    <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                      <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="text-gray-900 font-medium">No jobs found</h3>
                    <p className="text-gray-500 text-sm mt-1">Try adjusting your search filters</p>
                  </div>
                )}
            </div>
            
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex justify-center">
               <button className="text-sm font-medium text-gray-600 hover:text-gray-900 transition flex items-center gap-1">
                 View all listing requests
                 <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                 </svg>
               </button>
            </div>
        </div>
      </main>
    </div>
  )
}

const StatCard = ({ title, count, icon, color }) => {
  const colorClasses = {
    indigo: 'bg-indigo-50 text-indigo-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    blue: 'bg-blue-50 text-blue-600',
    purple: 'bg-purple-50 text-purple-600',
  }
  
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition">
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${colorClasses[color]}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{count}</p>
      </div>
    </div>
  )
}

// Icons
const CompanyIcon = () => (
  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
)

const BriefcaseIcon = () => (
   <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
   </svg>
)

const UserIcon = () => (
  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
)

const TrophyIcon = () => (
  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
)

export default AdminDashboard
