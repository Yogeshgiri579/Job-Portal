import React, { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Navbar from './Navbar'
import JobCard from './JobCard'
import Sidebar from './Sidebar'
import JobModal from './JobModal'
import { setFilters } from '../store/jobSlice'

const AllJobs = () => {
  const dispatch = useDispatch()
  const { jobs, filters } = useSelector((s) => s.jobs)
  const [selectedJob, setSelectedJob] = useState(null)
  const [page, setPage] = useState(1)
  const PER_PAGE = 6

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

  const totalPages = Math.ceil(filteredJobs.length / PER_PAGE)
  const paginatedJobs = filteredJobs.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="bg-white rounded-2xl px-6 py-5 shadow-sm mb-6 flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">All Jobs</h1>
            <p className="text-sm text-gray-500 mt-1">
              {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} found
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
            </svg>
            Showing {paginatedJobs.length} of {filteredJobs.length}
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="w-64 shrink-0 hidden md:block">
            <Sidebar onChange={(f) => { dispatch(setFilters(f)); setPage(1) }} />
          </div>

          {/* Jobs grid */}
          <div className="flex-1 min-w-0">
            {paginatedJobs.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center text-gray-400 shadow-sm">
                <div className="text-5xl mb-4">🔍</div>
                <p className="font-semibold text-lg">No jobs match your filters</p>
                <p className="text-sm mt-2">Try adjusting your search or clearing filters</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {paginatedJobs.map((job) => (
                    <JobCard key={job.id} job={job} onOpen={setSelectedJob} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center gap-2">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="px-4 py-2 rounded-lg border text-sm font-medium disabled:opacity-40 hover:bg-gray-50 transition"
                    >
                      ← Prev
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        onClick={() => setPage(p)}
                        className={`w-9 h-9 rounded-lg text-sm font-semibold transition ${p === page ? 'bg-emerald-600 text-white shadow' : 'border hover:bg-gray-50 text-gray-700'}`}
                      >
                        {p}
                      </button>
                    ))}
                    <button
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="px-4 py-2 rounded-lg border text-sm font-medium disabled:opacity-40 hover:bg-gray-50 transition"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>

      {selectedJob && <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />}
    </div>
  )
}

export default AllJobs
