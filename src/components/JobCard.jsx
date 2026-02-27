import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleSave, applyJob, markJobAsSeen, incrementJobView } from '../store/jobSlice'

const JobCard = ({ job, onOpen }) => {
  const dispatch = useDispatch()
  const { savedJobs, appliedJobs, applications, seenJobs = [] } = useSelector((s) => s.jobs)
  const auth = useSelector((s) => s.auth)
  const currentUser = auth.currentRole === 'admin' ? auth.adminUser : 
                      auth.currentRole === 'employer' ? auth.employerUser : 
                      auth.jobseekerUser
  const isSaved = savedJobs.includes(job.id)
  
  // Use applications list to check if current user applied (more robust than appliedJobs ID list)
  const isApplied = currentUser 
    ? applications.some(app => String(app.jobId) === String(job.id) && String(app.userId) === String(currentUser.id))
    : appliedJobs.includes(job.id)
  
  // Check if job is new (posted within last 48 hours)
  const isNew = job.postedAt && (new Date() - new Date(job.postedAt)) < 48 * 60 * 60 * 1000 && !seenJobs.includes(job.id)

  return (
    <div
      onClick={() => { dispatch(markJobAsSeen(job.id)); dispatch(incrementJobView(job.id)); onOpen && onOpen(job) }}
      className="border border-gray-100 rounded-2xl p-5 hover:shadow-lg hover:border-emerald-200 transition bg-white cursor-pointer group relative overflow-hidden"
    >
      {isNew && (
          <div className="absolute top-0 right-0">
             <div className="bg-rose-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-sm">NEW</div>
          </div>
      )}
      
      <div className="flex items-start justify-between gap-3 mt-1">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700 font-bold text-sm shrink-0">
            {job.company.charAt(0)}
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-900 group-hover:text-emerald-700 transition flex items-center gap-2">
                {job.title}
            </h3>
            <div className="text-sm text-gray-500">{job.company} • {job.location}</div>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-sm text-emerald-600 font-semibold">{job.salary}</div>
          <span className={`text-xs px-2 py-0.5 rounded-full ${job.type === 'Full-time' ? 'bg-emerald-100 text-emerald-700' : job.type === 'Contract' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
            {job.type}
          </span>
        </div>
      </div>

      <p className="mt-3 text-sm text-gray-600 line-clamp-2">{job.description}</p>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-1.5 flex-wrap">
          {job.tags.map((t) => (
            <span key={t} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{t}</span>
          ))}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={(e) => { e.stopPropagation(); dispatch(toggleSave(job.id)) }}
            className={`text-sm font-medium transition ${isSaved ? 'text-emerald-600' : 'text-gray-400 hover:text-emerald-600'}`}
            title={isSaved ? 'Unsave' : 'Save'}
          >
            {isSaved ? '♥ Saved' : '♡ Save'}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); dispatch(applyJob({ jobId: job.id, user: currentUser })); dispatch(markJobAsSeen(job.id)); onOpen && onOpen(job) }}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition ${isApplied ? 'bg-gray-200 text-gray-600 cursor-default' : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'}`}
            disabled={isApplied}
          >
            {isApplied ? 'Applied ✓' : 'Apply'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default JobCard
