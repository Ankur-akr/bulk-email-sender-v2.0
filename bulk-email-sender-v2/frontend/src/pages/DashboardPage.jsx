import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getDashboardStats, getCampaigns } from '../services/api'
import StatusBadge from '../components/StatusBadge'
import Spinner from '../components/Spinner'

import Overview from '../components/Overview'

export default function DashboardPage() {
  const [stats, setStats] = useState(null)
  const [campaigns, setCampaigns] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getDashboardStats(), getCampaigns()])
      .then(([statsRes, campRes]) => {
        setStats(statsRes.data)
        setCampaigns(campRes.data)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner />

  if (!stats) return <p role="alert">Unable to load the dashboard. <button className="navbtn" onClick={()=>window.location.reload()}>Retry</button></p>

  return (
    <div className="space-y-5 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Overview of your email campaigns</p>
      </div>

      <Overview campaigns={campaigns} sent={stats.emails_sent} failed={stats.failed_emails} pending={stats.pending_emails} />

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">Recent Campaigns</h2>
          <Link to="/campaigns" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">View all →</Link>
        </div>

        {campaigns.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-slate-500 text-sm">No campaigns yet</p>
            <Link to="/new-campaign"
                  className="mt-3 inline-flex items-center px-4 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">
              Create your first campaign
            </Link>
          </div>
        ) : (
          <>
            {/* Mobile: cards */}
            <ul className="md:hidden divide-y divide-slate-100">
              {campaigns.slice(0,5).map(c => (
                <li key={c.id}>
                  <Link to={`/campaigns/${c.id}`} className="block px-4 py-3 active:bg-slate-50">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900 text-sm truncate">{c.name}</p>
                        <p className="text-xs text-slate-400 truncate">{c.subject}</p>
                      </div>
                      <StatusBadge status={c.status} />
                    </div>
                    <div className="mt-2 flex items-center gap-4 text-xs">
                      <span className="text-green-600 font-medium">{c.stats.sent} accepted</span>
                      <span className="text-red-500 font-medium">{c.stats.failed} failed</span>
                      <span className="text-slate-500">{c.stats.total} total</span>
                      <span className="ml-auto text-slate-400">{new Date(c.created_at).toLocaleDateString()}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop: table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wide px-6 py-3">Campaign</th>
                    <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wide px-4 py-3">Date</th>
                    <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wide px-4 py-3">Status</th>
                    <th className="text-right text-xs font-medium text-slate-500 uppercase tracking-wide px-4 py-3">Accepted</th>
                    <th className="text-right text-xs font-medium text-slate-500 uppercase tracking-wide px-4 py-3">Failed</th>
                    <th className="text-right text-xs font-medium text-slate-500 uppercase tracking-wide px-6 py-3">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {campaigns.slice(0,5).map(c => (
                    <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-3">
                        <Link to={`/campaigns/${c.id}`} className="font-medium text-slate-900 hover:text-indigo-600 text-sm">{c.name}</Link>
                        <p className="text-xs text-slate-400 truncate max-w-xs">{c.subject}</p>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-500">{new Date(c.created_at).toLocaleDateString()}</td>
                      <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                      <td className="px-4 py-3 text-right text-sm text-green-600 font-medium">{c.stats.sent}</td>
                      <td className="px-4 py-3 text-right text-sm text-red-500 font-medium">{c.stats.failed}</td>
                      <td className="px-6 py-3 text-right text-sm text-slate-600 font-medium">{c.stats.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
