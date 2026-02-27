import { createSlice, current } from '@reduxjs/toolkit'

const loadFromStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}

const ALL_JOBS = [
  { id: 1, title: 'Frontend Developer', company: 'Acme Corp', location: 'Remote', salary: '₹8 - 12 LPA', type: 'Full-time', experience: '1-3', tags: ['React', 'Tailwind', 'JavaScript'], description: 'Build pixel-perfect UI components and work with product teams to ship features.', postedBy: null },
  { id: 2, title: 'Backend Engineer', company: 'TechWave', location: 'Bengaluru', salary: '₹15 - 22 LPA', type: 'Full-time', experience: '3-5', tags: ['Node.js', 'AWS', 'SQL'], description: 'Design and implement scalable backend services and APIs.', postedBy: null },
  { id: 3, title: 'Product Designer', company: 'DesignHouse', location: 'Mumbai', salary: '₹6 - 10 LPA', type: 'Contract', experience: '1-3', tags: ['Figma', 'UX', 'Research'], description: 'Lead UX efforts and craft delightful user experiences.', postedBy: null },
  { id: 4, title: 'Data Scientist', company: 'DataLabs', location: 'Hyderabad', salary: '₹18 - 28 LPA', type: 'Full-time', experience: '3-5', tags: ['Python', 'ML', 'TensorFlow'], description: 'Build ML models and extract insights from large datasets.', postedBy: null },
  { id: 5, title: 'DevOps Engineer', company: 'CloudNine', location: 'Pune', salary: '₹12 - 20 LPA', type: 'Full-time', experience: '3-5', tags: ['AWS', 'Docker', 'Kubernetes'], description: 'Manage CI/CD pipelines and cloud infrastructure at scale.', postedBy: null },
  { id: 6, title: 'iOS Developer', company: 'AppMakers', location: 'Remote', salary: '₹10 - 16 LPA', type: 'Full-time', experience: '1-3', tags: ['Swift', 'Xcode', 'iOS'], description: 'Develop high-quality iOS applications for millions of users.', postedBy: null },
  { id: 7, title: 'Android Developer', company: 'MobileFirst', location: 'Chennai', salary: '₹9 - 15 LPA', type: 'Full-time', experience: '1-3', tags: ['Kotlin', 'Android', 'Jetpack'], description: 'Build and maintain Android apps with modern architecture.', postedBy: null },
  { id: 8, title: 'Full Stack Developer', company: 'StartupXYZ', location: 'Bengaluru', salary: '₹14 - 22 LPA', type: 'Full-time', experience: '3-5', tags: ['React', 'Node.js', 'MongoDB'], description: 'Own features end-to-end from database to UI.', postedBy: null },
  { id: 9, title: 'UI/UX Designer', company: 'CreativeStudio', location: 'Delhi', salary: '₹5 - 9 LPA', type: 'Contract', experience: '0-1', tags: ['Figma', 'Adobe XD', 'Prototyping'], description: 'Create beautiful and intuitive user interfaces.', postedBy: null },
  { id: 10, title: 'Machine Learning Engineer', company: 'AI Ventures', location: 'Remote', salary: '₹20 - 35 LPA', type: 'Full-time', experience: '5+', tags: ['Python', 'PyTorch', 'NLP'], description: 'Research and deploy state-of-the-art ML models.', postedBy: null },
  { id: 11, title: 'QA Engineer', company: 'TestPro', location: 'Noida', salary: '₹6 - 10 LPA', type: 'Full-time', experience: '1-3', tags: ['Selenium', 'Jest', 'Cypress'], description: 'Ensure product quality through automated and manual testing.', postedBy: null },
  { id: 12, title: 'Blockchain Developer', company: 'CryptoTech', location: 'Remote', salary: '₹22 - 40 LPA', type: 'Full-time', experience: '3-5', tags: ['Solidity', 'Web3', 'Ethereum'], description: 'Build decentralized applications on blockchain platforms.', postedBy: null },
  { id: 13, title: 'Cloud Architect', company: 'SkyScale', location: 'Bengaluru', salary: '₹30 - 50 LPA', type: 'Full-time', experience: '5+', tags: ['AWS', 'Azure', 'GCP'], description: 'Design and oversee cloud infrastructure for enterprise clients.', postedBy: null },
  { id: 14, title: 'React Native Developer', company: 'CrossPlatform', location: 'Remote', salary: '₹10 - 18 LPA', type: 'Full-time', experience: '1-3', tags: ['React Native', 'JavaScript', 'Expo'], description: 'Build cross-platform mobile apps with React Native.', postedBy: null },
  { id: 15, title: 'Cybersecurity Analyst', company: 'SecureNet', location: 'Mumbai', salary: '₹12 - 20 LPA', type: 'Full-time', experience: '3-5', tags: ['Security', 'Penetration Testing', 'SIEM'], description: 'Protect systems and data from cyber threats.', postedBy: null },
]

const initialState = {
  jobs: loadFromStorage('jf_jobs') || ALL_JOBS,
  savedJobs: loadFromStorage('jf_saved') || [],
  appliedJobs: loadFromStorage('jf_applied') || [],
  applications: loadFromStorage('jf_applications') || [],
  filters: {},
  seenJobs: loadFromStorage('jf_seen') || [],
  notifications: loadFromStorage('jf_notifications') || [],
  jobViews: loadFromStorage('jf_jobviews') || {},
  readNotifications: loadFromStorage('jf_read_notifs') || [],
}

const jobSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    setFilters(state, action) {
      state.filters = action.payload
    },
    toggleSave(state, action) {
      const id = action.payload
      if (state.savedJobs.includes(id)) {
        state.savedJobs = state.savedJobs.filter((x) => x !== id)
      } else {
        state.savedJobs.push(id)
      }
      save('jf_saved', state.savedJobs)
    },
    markJobAsSeen(state, action) {
      if (!state.seenJobs) state.seenJobs = []
      if (!state.seenJobs.includes(action.payload)) {
        state.seenJobs.push(action.payload)
        save('jf_seen', current(state.seenJobs))
      }
    },
    incrementJobView(state, action) {
      if (!state.jobViews) state.jobViews = {}
      const id = String(action.payload)
      state.jobViews[id] = (state.jobViews[id] || 0) + 1
      save('jf_jobviews', current(state.jobViews))
    },
    markNotificationAsRead(state, action) {
        if (!state.readNotifications) state.readNotifications = []
        if (!state.readNotifications.includes(action.payload)) {
            state.readNotifications.push(action.payload)
            save('jf_read_notifs', current(state.readNotifications))
        }
    },
    applyJob(state, action) {
      const payload = action.payload
      // Handle both legacy (ID only) and new (object) payload formats
      const jobId = typeof payload === 'object' ? payload.jobId : payload
      const user = typeof payload === 'object' ? payload.user : null

      // Ensure arrays exist to prevent crashes
      if (!state.appliedJobs) state.appliedJobs = []
      if (!state.applications) state.applications = []

      // 1. Update legacy appliedJobs list (simple ID list)
      if (!state.appliedJobs.includes(jobId)) {
        state.appliedJobs.push(jobId)
        save('jf_applied', current(state.appliedJobs))
      }

      // 2. Add detailed application record if user info is provided
      if (user && user.id) {
         // Check if this specific user has already applied to this specific job
         // We use String() to ensure type safety between IDs
         const exists = state.applications.find(app => 
           String(app.jobId) === String(jobId) && String(app.userId) === String(user.id)
         )
         
         if (!exists) {
             const newApplication = {
                 id: Date.now(),
                 jobId,
                 userId: user.id,
                 applicantName: user.name || 'Unknown',
                 applicantEmail: user.email || 'No Email',
                 status: 'pending',
                 date: new Date().toISOString()
             }
             state.applications.push(newApplication)
             // Force save immediately using current() for clean serialization
             save('jf_applications', current(state.applications))
         }
      }
    },
    updateApplicationStatus(state, action) {
        const { id, status } = action.payload
        const app = state.applications.find(a => a.id === id)
        if (app) {
            app.status = status
            save('jf_applications', current(state.applications))
        }
    },
    postJob(state, action) {
      const job = { ...action.payload, id: Date.now(), postedAt: new Date().toISOString(), status: 'pending' }
      state.jobs.unshift(job)
      save('jf_jobs', current(state.jobs))
    },
    approveJob(state, action) {
      const job = state.jobs.find((j) => String(j.id) === String(action.payload))
      if (job) {
        job.status = 'approved'
        if (!state.notifications) state.notifications = []
        state.notifications.push({
          id: Date.now(),
          type: 'new_job',
          jobId: job.id,
          message: `${job.title} at ${job.company}`,
          date: new Date().toISOString()
        })
        save('jf_jobs', current(state.jobs))
        save('jf_notifications', current(state.notifications))
      }
    },
    rejectJob(state, action) {
      const job = state.jobs.find((j) => String(j.id) === String(action.payload))
      if (job) {
        job.status = 'rejected'
        save('jf_jobs', current(state.jobs))
      }
    },
    deleteJob(state, action) {
      const jobId = String(action.payload)
      state.jobs = state.jobs.filter((j) => String(j.id) !== jobId)
      save('jf_jobs', current(state.jobs))
    },
  },
})

export const { setFilters, toggleSave, applyJob, updateApplicationStatus, postJob, approveJob, rejectJob, deleteJob, markJobAsSeen, incrementJobView, markNotificationAsRead } = jobSlice.actions
export default jobSlice.reducer
