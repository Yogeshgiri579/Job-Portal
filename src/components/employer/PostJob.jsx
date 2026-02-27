import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { postJob } from '../../store/jobSlice'

const PostJob = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const auth = useSelector((s) => s.auth)
  const currentUser = auth.currentRole === 'admin' ? auth.adminUser :
                      auth.currentRole === 'employer' ? auth.employerUser :
                      auth.jobseekerUser

  const [form, setForm] = useState({
    title: '',
    company: currentUser?.name || '',
    location: '',
    salary: '',
    type: 'Full-time',
    experience: '1-3',
    tags: '',
    description: '',
  })
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.title || !form.company || !form.location || !form.description) {
      return setError('Please fill all required fields')
    }
    const tagsArr = form.tags.split(',').map((t) => t.trim()).filter(Boolean)
    dispatch(postJob({
      ...form,
      tags: tagsArr,
      postedBy: currentUser?.id,
    }))
    setSuccess(true)
    setTimeout(() => navigate('/employer/dashboard'), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-sm">JF</div>
          <span className="font-bold text-lg text-gray-900">Job Finder <span className="text-indigo-600 text-sm font-medium">Employer</span></span>
          <nav className="hidden lg:flex items-center gap-5 text-sm text-gray-600 ml-4">
            <Link to="/employer/dashboard" className="hover:text-indigo-600 font-medium transition">Dashboard</Link>
            <Link to="/employer/post-job" className="text-indigo-600 font-semibold">Post a Job</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-10">
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold text-gray-900">Post a New Job</h1>
          <p className="text-gray-500 mt-1">Fill in the details to reach thousands of qualified candidates</p>
        </div>

        {success && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl font-medium">
            ✅ Job posted successfully! Redirecting to dashboard…
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Job Title *</label>
            <input name="title" value={form.title} onChange={handleChange} required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              placeholder="e.g. Senior React Developer" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Company Name *</label>
            <input name="company" value={form.company} onChange={handleChange} required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              placeholder="e.g. Acme Corp" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Location *</label>
              <input name="location" value={form.location} onChange={handleChange} required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                placeholder="e.g. Remote, Bengaluru" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Salary Range</label>
              <input name="salary" value={form.salary} onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                placeholder="e.g. ₹10 - 15 LPA" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Job Type</label>
              <select name="type" value={form.type} onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition">
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Experience</label>
              <select name="experience" value={form.experience} onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition">
                <option value="0-1">0-1 yrs</option>
                <option value="1-3">1-3 yrs</option>
                <option value="3-5">3-5 yrs</option>
                <option value="5+">5+ yrs</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Skills / Tags</label>
            <input name="tags" value={form.tags} onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              placeholder="e.g. React, Node.js, AWS (comma-separated)" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Job Description *</label>
            <textarea name="description" value={form.description} onChange={handleChange} required rows={5}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
              placeholder="Describe the role, responsibilities, and requirements…" />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button type="submit"
              className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm shadow transition">
              Post Job
            </button>
            <Link to="/employer/dashboard"
              className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition text-center">
              Cancel
            </Link>
          </div>
        </form>
      </main>
    </div>
  )
}

export default PostJob
