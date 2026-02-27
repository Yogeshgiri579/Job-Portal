import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { applyJob, toggleSave } from '../store/jobSlice'

const JobModal = ({ job, onClose }) => {
  const dispatch = useDispatch()
  const { savedJobs, appliedJobs, applications = [] } = useSelector((s) => s.jobs)
  const auth = useSelector((s) => s.auth)
  const currentUser = auth.currentRole === 'admin' ? auth.adminUser : 
                      auth.currentRole === 'employer' ? auth.employerUser : 
                      auth.jobseekerUser
  const isSaved = savedJobs.includes(job?.id)
  
  const isApplied = currentUser 
    ? applications.some(app => String(app.jobId) === String(job?.id) && String(app.userId) === String(currentUser.id))
    : appliedJobs.includes(job?.id)

  if (!job) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <div
        className="bg-white max-w-2xl w-full rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-xl font-bold backdrop-blur">
                {job.company.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-bold">{job.title}</h2>
                <div className="text-emerald-100 text-sm mt-0.5">{job.company} • {job.location}</div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition text-white"
            >
              ✕
            </button>
          </div>

          <div className="flex items-center gap-3 mt-4 flex-wrap">
            <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">{job.type}</span>
            <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">💰 {job.salary}</span>
            {job.experience && (
              <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">🎯 {job.experience} yrs exp</span>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          <div className="mb-4">
            <h3 className="font-bold text-gray-900 mb-2">About this role</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{job.description}</p>
          </div>

          <div className="mb-6">
            <h3 className="font-bold text-gray-900 mb-2">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {job.tags.map((t) => (
                <span key={t} className="text-sm bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-medium">{t}</span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => { dispatch(applyJob({ jobId: job.id, user: currentUser })); }}
              disabled={isApplied}
              className={`flex-1 py-3 rounded-xl font-semibold text-sm transition shadow ${isApplied ? 'bg-gray-200 text-gray-600 cursor-default' : 'bg-emerald-600 hover:bg-emerald-700 text-white'}`}
            >
              {isApplied ? '✓ Already Applied' : 'Apply Now'}
            </button>
            <button
              onClick={() => dispatch(toggleSave(job.id))}
              className={`px-5 py-3 rounded-xl font-semibold text-sm border transition ${isSaved ? 'border-emerald-600 text-emerald-600 bg-emerald-50' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
            >
              {isSaved ? '♥ Saved' : '♡ Save'}
            </button>
            <button
              onClick={onClose}
              className="px-5 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-medium transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default JobModal
