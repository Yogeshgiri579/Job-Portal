import React from 'react'
import { useSelector } from 'react-redux'
import Navbar from './Navbar'

const Profile = () => {
    const auth = useSelector((s) => s.auth)
    const currentUser = auth.currentRole === 'admin' ? auth.adminUser : 
                        auth.currentRole === 'employer' ? auth.employerUser : 
                        auth.jobseekerUser
    const { applications = [], savedJobs = [], jobs = [] } = useSelector((s) => s.jobs)

    const myApplications = applications.filter((app) => String(app.userId) === String(currentUser?.id))
    const mySavedJobsIds = savedJobs

    // Real saved jobs data
    const mySavedJobs = jobs.filter((j) => mySavedJobsIds.includes(j.id))

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            <main className="max-w-5xl mx-auto px-4 py-8 flex-1 w-full">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-6">My Profile</h1>

                {/* Notifications Section */}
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
                            <div className={`text-2xl mt-0.5 ${isReviewing ? '' : ''}`}>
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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Main info card */}
                    <div className="md:col-span-1 space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-center">
                            <div className="w-24 h-24 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-bold text-4xl mb-4">
                                {currentUser?.name?.charAt(0)?.toUpperCase()}
                            </div>
                            <h2 className="text-xl font-bold text-gray-900">{currentUser?.name}</h2>
                            <p className="text-sm text-gray-500">{currentUser?.email}</p>
                            <span className="mt-3 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 capitalize">
                                {currentUser?.role}
                            </span>
                            <button className="mt-5 w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold shadow transition">
                                Edit Profile
                            </button>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h3 className="font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Stats</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 text-sm">Applied Jobs</span>
                                    <span className="font-bold text-gray-900">{myApplications.length}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 text-sm">Saved Jobs</span>
                                    <span className="font-bold text-gray-900">{mySavedJobs.length}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-2 space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
                                <h3 className="font-bold text-gray-900">About Me</h3>
                                <button className="text-sm text-emerald-600 font-semibold hover:underline">Edit</button>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Passionate and driven professional looking for exciting opportunities. Experienced in front-end development, specifically React, and always eager to learn new technologies and frameworks. Team-oriented and highly adaptive in fast-paced environments.
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
                                <h3 className="font-bold text-gray-900">Resume</h3>
                                <button className="text-sm text-emerald-600 font-semibold hover:underline">Upload New</button>
                            </div>
                            <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition">
                                <div className="w-10 h-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center font-bold">
                                    PDF
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-gray-900">{currentUser?.name?.replace(/\s/g, '_')}_Resume.pdf</p>
                                    <p className="text-xs text-gray-500">Updated 2 days ago • 1.2 MB</p>
                                </div>
                                <button className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-semibold rounded-lg hover:bg-gray-200 transition">
                                    Download
                                </button>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h3 className="font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Recent Applications</h3>
                            <div className="space-y-4">
                                {myApplications.length > 0 ? (
                                    myApplications.slice(0, 3).map((app) => {
                                        const job = jobs.find(j => j.id === app.jobId)
                                        return (
                                            <div key={app.id} className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-900">{job?.title || 'Unknown Job'}</p>
                                                    <p className="text-xs text-gray-500">{job?.company} • {new Date(app.date).toLocaleDateString()}</p>
                                                </div>
                                                <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${app.status === 'accepted' ? 'bg-emerald-100 text-emerald-700' :
                                                        app.status === 'rejected' ? 'bg-red-100 text-red-700' :
                                                            app.status === 'shortlisted' ? 'bg-purple-100 text-purple-700' :
                                                                app.status === 'reviewing' ? 'bg-blue-100 text-blue-700' :
                                                                    'bg-amber-100 text-amber-700'
                                                    }`}>
                                                    {app.status}
                                                </span>
                                            </div>
                                        )
                                    })
                                ) : (
                                    <p className="text-sm text-gray-500">You haven't applied to any jobs yet.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Profile
