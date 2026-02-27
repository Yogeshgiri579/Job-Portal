import { createSlice } from '@reduxjs/toolkit'

// Use localStorage for persistent data (users database)
const loadFromLocalStorage = (key) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const saveToLocalStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}

// Use sessionStorage for session-specific data (tab-specific authentication)
const loadFromSessionStorage = (key) => {
  try {
    const raw = sessionStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const saveToSessionStorage = (key, value) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value))
  } catch {}
}

const clearSessionStorage = (key) => {
  try {
    sessionStorage.removeItem(key)
  } catch {}
}

const usersKey = 'jf_users'
const jobseekerSessionKey = 'jf_session_jobseeker'
const employerSessionKey = 'jf_session_employer'
const adminSessionKey = 'jf_session_admin'
const currentRoleKey = 'jf_current_role'

const initialState = {
  users: loadFromLocalStorage(usersKey) || [],
  jobseekerUser: loadFromSessionStorage(jobseekerSessionKey) || null,
  employerUser: loadFromSessionStorage(employerSessionKey) || null,
  adminUser: loadFromSessionStorage(adminSessionKey) || null,
  currentRole: loadFromSessionStorage(currentRoleKey) || 'jobseeker',
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signup(state, action) {
      const { name, email, password, role } = action.payload
      const exists = state.users.find((u) => u.email === email)
      if (exists) {
        state.error = 'Email already registered'
        return
      }
      const user = { id: Date.now(), name, email, password, role: role || 'jobseeker' }
      state.users.push(user)
      
      // Save user to their role-specific session (sessionStorage for tab-specific auth)
      if (role === 'employer') {
        state.employerUser = user
        saveToSessionStorage(employerSessionKey, user)
        state.currentRole = 'employer'
        saveToSessionStorage(currentRoleKey, 'employer')
      } else if (role === 'admin') {
        state.adminUser = user
        saveToSessionStorage(adminSessionKey, user)
        state.currentRole = 'admin'
        saveToSessionStorage(currentRoleKey, 'admin')
      } else {
        state.jobseekerUser = user
        saveToSessionStorage(jobseekerSessionKey, user)
        state.currentRole = 'jobseeker'
        saveToSessionStorage(currentRoleKey, 'jobseeker')
      }
      
      state.error = null
      saveToLocalStorage(usersKey, state.users)
    },
    login(state, action) {
      const { email, password, role } = action.payload
      
      // Hardcoded admin for demo purposes
      if (role === 'admin' && email === 'admin@jobfinder.com' && password === 'admin') {
        const adminUser = { id: 'admin', name: 'System Admin', email, role: 'admin' }
        state.adminUser = adminUser
        state.currentRole = 'admin'
        state.error = null
        saveToSessionStorage(adminSessionKey, adminUser)
        saveToSessionStorage(currentRoleKey, 'admin')
        return
      }

      // First check credentials regardless of role
      const user = state.users.find(
        (u) => u.email === email && u.password === password
      )
      if (!user) {
        state.error = 'Invalid email or password. Please sign up first.'
        return
      }
      // If a specific role was requested, check for mismatch
      if (role && user.role !== role) {
        state.error = `This account is registered as a ${user.role === 'employer' ? 'Employer' : 'Job Seeker'}. Please use the correct sign-in button.`
        return
      }
      
      // Store user in their role-specific session (sessionStorage for tab-specific auth)
      if (user.role === 'employer') {
        state.employerUser = user
        saveToSessionStorage(employerSessionKey, user)
        state.currentRole = 'employer'
        saveToSessionStorage(currentRoleKey, 'employer')
      } else if (user.role === 'admin') {
        state.adminUser = user
        saveToSessionStorage(adminSessionKey, user)
        state.currentRole = 'admin'
        saveToSessionStorage(currentRoleKey, 'admin')
      } else {
        state.jobseekerUser = user
        saveToSessionStorage(jobseekerSessionKey, user)
        state.currentRole = 'jobseeker'
        saveToSessionStorage(currentRoleKey, 'jobseeker')
      }
      
      state.error = null
    },
    logout(state, action) {
      const role = action.payload || state.currentRole
      
      if (role === 'admin') {
        state.adminUser = null
        clearSessionStorage(adminSessionKey)
      } else if (role === 'employer') {
        state.employerUser = null
        clearSessionStorage(employerSessionKey)
      } else {
        state.jobseekerUser = null
        clearSessionStorage(jobseekerSessionKey)
      }
      
      // If logging out current role, find another logged-in user in this tab
      if (role === state.currentRole) {
        if (state.adminUser) {
          state.currentRole = 'admin'
        } else if (state.employerUser) {
          state.currentRole = 'employer'
        } else if (state.jobseekerUser) {
          state.currentRole = 'jobseeker'
        } else {
          state.currentRole = 'jobseeker'
        }
      }
      
      saveToSessionStorage(currentRoleKey, state.currentRole)
      state.error = null
    },
    clearError(state) {
      state.error = null
    },
    switchRole(state, action) {
      const role = action.payload
      
      // Check if user is logged into this role
      if (role === 'admin' && state.adminUser) {
        state.currentRole = 'admin'
      } else if (role === 'employer' && state.employerUser) {
        state.currentRole = 'employer'
      } else if (role === 'jobseeker' && state.jobseekerUser) {
        state.currentRole = 'jobseeker'
      } else {
        state.error = `Not logged in as ${role}`
        return
      }
      
      state.error = null
      saveToSessionStorage(currentRoleKey, state.currentRole)
    },
  },
})

export const { signup, login, logout, clearError, switchRole } = authSlice.actions

// Helper getter for currentUser
export const getCurrentUser = (state) => {
  const { currentRole, jobseekerUser, employerUser, adminUser } = state.auth
  if (currentRole === 'admin') return adminUser
  if (currentRole === 'employer') return employerUser
  return jobseekerUser
}

export default authSlice.reducer
