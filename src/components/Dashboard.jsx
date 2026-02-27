import React, { useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Navbar from './Navbar'
import JobCard from './JobCard'
import Sidebar from './Sidebar'
import JobModal from './JobModal'
import AdsBanner from './AdsBanner'
import { setFilters } from '../store/jobSlice'
import { switchRole } from '../store/authSlice'
import { useState } from 'react'

const Dashboard = () => {
  const dispatch = useDispatch()
  const { jobs, filters, applications = [] } = useSelector((s) => s.jobs)
  const auth = useSelector((s) => s.auth)
  const currentUser = auth.currentRole === 'admin' ? auth.adminUser : 
                      auth.currentRole === 'employer' ? auth.employerUser : 
                      auth.jobseekerUser
  const [selectedJob, setSelectedJob] = useState(null)

  // if we hit job seeker dashboard and a jobseeker session exists, set role
  React.useEffect(() => {
    if (auth.currentRole !== 'jobseeker' && auth.jobseekerUser) {
      dispatch(switchRole('jobseeker'))
    }
  }, [auth.currentRole, auth.jobseekerUser, dispatch])

  // Get user's applications with status updates
  const myApplications = applications.filter(app => String(app.userId) === String(currentUser?.id))

  const filteredJobs = useMemo(() => {
    return jobs.filter((j) => {
      if (j.status && j.status !== 'approved') return false

      if (filters.query) {
        const q = filters.query.toLowerCase()
        const haystack = `${j.title} ${j.company} ${j.tags.join(' ')} ${j.location}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      if (filters.location) {
        if (!j.location.toLowerCase().includes(filters.location.toLowerCase())) return false
      }
      if (filters.type) {
        if (j.type !== filters.type) return false
      }
      if (filters.experience && filters.experience !== '') {
        if (j.experience !== filters.experience) return false
      }
      if (filters.tags && filters.tags.length > 0) {
        const hasTag = filters.tags.some((t) => j.tags.includes(t))
        if (!hasTag) return false
      }
      return true
    })
  }, [jobs, filters])

  const recommendedJobs = filteredJobs.slice(0, 6)
  const moreJobs = jobs.filter((j) => !j.status || j.status === 'approved').slice(0, 9)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Ads Banner */}
        <AdsBanner />

        {/* Application Status Notifications */}
        {myApplications.some(app => ['reviewing', 'shortlisted'].includes(app.status)) && (
          <div className="mb-6 space-y-3">
            {myApplications
              .filter(app => ['reviewing', 'shortlisted'].includes(app.status))
              .map((app) => {
                const job = jobs.find(j => j.id === app.jobId)
                const isReviewing = app.status === 'reviewing'
                return (
                  <div
                    key={app.id}
                    className={`rounded-2xl p-4 border flex items-start gap-4 ${
                      isReviewing
                        ? 'bg-blue-50 border-blue-200'
                        : 'bg-purple-50 border-purple-200'
                    }`}
                  >
                    <div className="text-2xl mt-0.5">
                      {isReviewing ? '👀' : '⭐'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-semibold text-sm ${
                        isReviewing ? 'text-blue-900' : 'text-purple-900'
                      }`}>
                        {isReviewing ? 'Application Under Review' : 'Application Shortlisted'}
                      </h3>
                      <p className={`text-xs mt-1 ${
                        isReviewing ? 'text-blue-700' : 'text-purple-700'
                      }`}>
                        Your application for <span className="font-semibold">{job?.title || 'Unknown Job'}</span> at {job?.company || 'Unknown Company'} {
                          isReviewing
                            ? 'is being reviewed by the employer.'
                            : 'has been shortlisted! Great progress.'
                        }
                      </p>
                    </div>
                  </div>
                )
              })}
          </div>
        )}

        {/* Recommended header */}
        <section className="bg-white rounded-2xl px-6 py-5 shadow-sm mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Recommended for you</h1>
            <p className="text-sm text-gray-500 mt-1">Jobs we think match your profile</p>
          </div>
        </section>

        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="w-64 shrink-0 hidden md:block">
            <Sidebar onChange={(f) => dispatch(setFilters(f))} />
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Recommended jobs grid */}
            {recommendedJobs.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 text-center text-gray-400 shadow-sm">
                <div className="text-4xl mb-3">🔍</div>
                <p className="font-medium">No jobs match your filters</p>
                <p className="text-sm mt-1">Try adjusting your search or filters</p>
              </div>
            ) : (
              <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {recommendedJobs.map((job) => (
                  <JobCard key={job.id} job={job} onOpen={setSelectedJob} />
                ))}
              </section>
            )}

            {/* More jobs section */}
            <section className="mt-10">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-gray-900">More jobs you may like</h2>
                <Link
                  to="/jobs"
                  className="text-sm text-emerald-600 font-semibold hover:underline flex items-center gap-1"
                >
                  View all jobs
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {moreJobs.map((j) => (
                  <button
                    key={j.id}
                    onClick={() => setSelectedJob(j)}
                    className="p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition text-left group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-700 font-bold text-sm shrink-0">
                        {j.company.charAt(0)}
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${j.type === 'Full-time' ? 'bg-emerald-100 text-emerald-700' : j.type === 'Contract' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                        {j.type}
                      </span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mt-2 group-hover:text-emerald-700 transition text-sm">{j.title}</h4>
                    <div className="text-xs text-gray-500 mt-0.5">{j.company} • {j.location}</div>
                    <div className="text-xs text-emerald-600 font-medium mt-1">{j.salary}</div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {j.tags.slice(0, 2).map((t) => (
                        <span key={t} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{t}</span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-6 text-center">
                <Link
                  to="/jobs"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-sm shadow transition"
                >
                  View All Jobs
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>

      {selectedJob && <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />}
    </div>
  )
}

export default Dashboard
