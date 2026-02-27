import React, { useState } from 'react'

const AVAILABLE_TAGS = ['React', 'Node.js', 'Design', 'AWS', 'SQL', 'Python', 'Kotlin', 'Swift']

const Sidebar = ({ onChange }) => {
  const [location, setLocation] = useState('')
  const [type, setType] = useState('')
  const [query, setQuery] = useState('')
  const [experience, setExperience] = useState('')
  const [salaryMin, setSalaryMin] = useState('')
  const [salaryMax, setSalaryMax] = useState('')
  const [tags, setTags] = useState([])

  const toggleTag = (t) => {
    setTags((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]))
  }

  const apply = () => {
    onChange && onChange({ location, type, query, experience, salaryMin, salaryMax, tags })
  }

  const reset = () => {
    setLocation('')
    setType('')
    setQuery('')
    setExperience('')
    setSalaryMin('')
    setSalaryMax('')
    setTags([])
    onChange && onChange({})
  }

  return (
    <aside className="w-full bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <h4 className="font-bold text-gray-900 mb-4">Filters</h4>

      <div className="mb-4">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Keyword</label>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="mt-1.5 w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
          placeholder="Title, skill or company"
        />
      </div>

      <div className="mb-4">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Location</label>
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="mt-1.5 w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
          placeholder="City or remote"
        />
      </div>

      <div className="mb-4">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Job Type</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="mt-1.5 w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
        >
          <option value="">Any</option>
          <option value="Full-time">Full-time</option>
          <option value="Contract">Contract</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Experience</label>
        <select
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          className="mt-1.5 w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
        >
          <option value="">Any</option>
          <option value="0-1">0-1 yrs</option>
          <option value="1-3">1-3 yrs</option>
          <option value="3-5">3-5 yrs</option>
          <option value="5+">5+ yrs</option>
        </select>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Min Salary</label>
          <input
            value={salaryMin}
            onChange={(e) => setSalaryMin(e.target.value)}
            className="mt-1.5 w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
            placeholder="5 LPA"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Max Salary</label>
          <input
            value={salaryMax}
            onChange={(e) => setSalaryMax(e.target.value)}
            className="mt-1.5 w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
            placeholder="25 LPA"
          />
        </div>
      </div>

      <div className="mb-5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Skills</label>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {AVAILABLE_TAGS.map((t) => (
            <button
              key={t}
              onClick={() => toggleTag(t)}
              type="button"
              className={`text-xs px-2.5 py-1 rounded-full font-medium transition ${tags.includes(t) ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={apply}
          className="flex-1 px-3 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold transition shadow-sm"
        >
          Apply Filters
        </button>
        <button
          onClick={reset}
          className="flex-1 px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition"
        >
          Reset
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
