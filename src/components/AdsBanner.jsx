import React, { useState, useEffect } from 'react'

const ADS = [
  {
    id: 1,
    type: 'Hackathon',
    badge: '🏆 Hackathon',
    badgeColor: 'bg-orange-100 text-orange-700',
    title: 'HackIndia 2026 — Win ₹10 Lakh',
    subtitle: 'Build AI-powered solutions. 48-hour online hackathon open to all.',
    cta: 'Register Free',
    ctaColor: 'bg-orange-500 hover:bg-orange-600',
    bg: 'from-orange-50 to-amber-50',
    border: 'border-orange-200',
    icon: '🚀',
    date: 'Mar 15–17, 2026',
  },
  {
    id: 2,
    type: 'Live Session',
    badge: '🎙️ Live Session',
    badgeColor: 'bg-purple-100 text-purple-700',
    title: 'Crack Your Next Tech Interview',
    subtitle: 'Live mock interviews + resume review with senior engineers from Google & Amazon.',
    cta: 'Join Free',
    ctaColor: 'bg-purple-600 hover:bg-purple-700',
    bg: 'from-purple-50 to-indigo-50',
    border: 'border-purple-200',
    icon: '🎯',
    date: 'Feb 28, 2026 • 7 PM IST',
  },
  {
    id: 3,
    type: 'Workshop',
    badge: '📚 Workshop',
    badgeColor: 'bg-blue-100 text-blue-700',
    title: 'Full Stack Bootcamp — Cohort 12',
    subtitle: '12-week intensive program. React, Node.js, AWS. 95% placement rate.',
    cta: 'Apply Now',
    ctaColor: 'bg-blue-600 hover:bg-blue-700',
    bg: 'from-blue-50 to-cyan-50',
    border: 'border-blue-200',
    icon: '💻',
    date: 'Starts Mar 1, 2026',
  },
  {
    id: 4,
    type: 'Hackathon',
    badge: '🏆 Hackathon',
    badgeColor: 'bg-emerald-100 text-emerald-700',
    title: 'Open Source Sprint — GitHub x Job Finder',
    subtitle: 'Contribute to open source, earn badges, get noticed by top recruiters.',
    cta: 'Join Sprint',
    ctaColor: 'bg-emerald-600 hover:bg-emerald-700',
    bg: 'from-emerald-50 to-teal-50',
    border: 'border-emerald-200',
    icon: '⚡',
    date: 'Feb 28 – Mar 7, 2026',
  },
]

const AdsBanner = () => {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimating(true)
      setTimeout(() => {
        setCurrent((c) => (c + 1) % ADS.length)
        setAnimating(false)
      }, 300)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const goTo = (idx) => {
    if (idx === current) return
    setAnimating(true)
    setTimeout(() => {
      setCurrent(idx)
      setAnimating(false)
    }, 300)
  }

  const ad = ADS[current]

  return (
    <div className={`rounded-2xl border ${ad.border} bg-gradient-to-r ${ad.bg} p-5 mb-6 transition-all duration-300 ${animating ? 'opacity-0 translate-y-1' : 'opacity-100 translate-y-0'}`}>
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-start gap-4">
          <div className="text-3xl">{ad.icon}</div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${ad.badgeColor}`}>{ad.badge}</span>
              <span className="text-xs text-gray-500">{ad.date}</span>
            </div>
            <h3 className="font-bold text-gray-900 text-base">{ad.title}</h3>
            <p className="text-sm text-gray-600 mt-0.5">{ad.subtitle}</p>
          </div>
        </div>
        <button className={`${ad.ctaColor} text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow transition whitespace-nowrap`}>
          {ad.cta}
        </button>
      </div>

      {/* Dots */}
      <div className="flex items-center gap-1.5 mt-4 justify-center">
        {ADS.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2 bg-gray-600' : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'}`}
          />
        ))}
      </div>
    </div>
  )
}

export default AdsBanner
