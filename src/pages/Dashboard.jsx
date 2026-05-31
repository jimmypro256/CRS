import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FileText,
  Search,
  Scale,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  Clock,
  CheckCircle,
  Shield,
  Users,
  ArrowUpRight,
  BarChart3,
  Activity,
} from 'lucide-react'
import { mockCases } from '../data/mockData'

const kpiCards = [
  { label: 'Total Reports', value: '297', icon: FileText, change: '+12 this month', accent: 'text-ug-yellow', bg: 'bg-ug-yellow/10', ring: 'ring-ug-yellow/20' },
  { label: 'Under Investigation', value: '84', icon: Search, change: '28.3% of total', accent: 'text-blue-400', bg: 'bg-blue-500/10', ring: 'ring-blue-500/20' },
  { label: 'Closed / Prosecuted', value: '63', icon: Scale, change: '21.2% resolved', accent: 'text-emerald-400', bg: 'bg-emerald-500/10', ring: 'ring-emerald-500/20' },
  { label: 'UGX Recovered', value: '2.4B', icon: TrendingUp, change: 'UGX 120M in rewards', accent: 'text-purple-400', bg: 'bg-purple-500/10', ring: 'ring-purple-500/20' },
]

const statusColors = {
  Submitted: 'border-slate-600 bg-slate-800/50 text-slate-300',
  Verified: 'border-blue-500/30 bg-blue-500/10 text-blue-400',
  'Under Investigation': 'border-ug-yellow/30 bg-ug-yellow/10 text-ug-yellow',
  'Closed - Referred for Prosecution': 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
  'Dismissed - Insufficient Evidence': 'border-red-500/30 bg-red-500/10 text-red-400',
}

const recentCases = mockCases.slice(0, 5)

const statusDistribution = [
  { label: 'Submitted', count: 43, pct: 14.5, color: 'bg-slate-500' },
  { label: 'Verified', count: 38, pct: 12.8, color: 'bg-blue-500' },
  { label: 'Under Investigation', count: 84, pct: 28.3, color: 'bg-ug-yellow' },
  { label: 'Closed / Prosecuted', count: 63, pct: 21.2, color: 'bg-emerald-500' },
  { label: 'Dismissed', count: 69, pct: 23.2, color: 'bg-red-500' },
]

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-white">Dashboard</h1>
          <p className="text-sm text-slate-500">System overview & case activity</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/report"
            className="inline-flex items-center gap-2 rounded-lg bg-ug-yellow px-4 py-2 text-xs font-bold text-ug-black transition-all hover:bg-ug-yellow/90"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            New Report
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((k) => (
          <div key={k.label} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 backdrop-blur-sm transition-all hover:border-slate-700">
            <div className="flex items-center justify-between">
              <div className={`rounded-lg ${k.bg} p-2.5 ring-1 ${k.ring}`}>
                <k.icon className={`h-4 w-4 ${k.accent}`} />
              </div>
              <span className="text-2xl font-black text-white">{k.value}</span>
            </div>
            <p className="mt-2 text-sm font-medium text-slate-400">{k.label}</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-slate-600">
              <ArrowUpRight className="h-3 w-3 text-emerald-500" />
              {k.change}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60">
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
              <h2 className="flex items-center gap-2 text-sm font-bold text-white">
                <Activity className="h-4 w-4 text-ug-yellow" />
                Recent Cases
              </h2>
              <Link to="/admin" className="text-xs font-medium text-ug-yellow hover:text-ug-yellow/80">
                View All
              </Link>
            </div>
            <div className="divide-y divide-slate-800">
              {recentCases.map((c) => (
                <div key={c.id} className="flex items-center justify-between px-5 py-3.5 transition-colors hover:bg-slate-800/30">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                      c.priority === 'Critical' ? 'bg-red-500/10' : c.priority === 'High' ? 'bg-ug-yellow/10' : 'bg-blue-500/10'
                    }`}>
                      <AlertTriangle className={`h-3.5 w-3.5 ${
                        c.priority === 'Critical' ? 'text-red-400' : c.priority === 'High' ? 'text-ug-yellow' : 'text-blue-400'
                      }`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <code className="font-mono text-xs font-bold text-slate-300">{c.id}</code>
                        <span className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${statusColors[c.status]}`}>
                          {c.status === 'Under Investigation' ? 'Investigating' : c.status.startsWith('Closed') ? 'Closed' : c.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">{c.mda} &bull; {c.district}</p>
                    </div>
                  </div>
                  <span className="text-xs text-slate-600">{c.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60">
            <div className="border-b border-slate-800 px-5 py-3.5">
              <h2 className="flex items-center gap-2 text-sm font-bold text-white">
                <BarChart3 className="h-4 w-4 text-ug-yellow" />
                Case Status Distribution
              </h2>
            </div>
            <div className="p-5">
              {statusDistribution.map((s) => (
                <div key={s.label} className="mb-4 last:mb-0">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="text-slate-300">{s.label}</span>
                    <span className="font-mono font-bold text-white">{s.count}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full ${s.color} transition-all duration-700`}
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                  <span className="mt-0.5 block text-[10px] text-slate-600">{s.pct}% of total</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-white">
              <Shield className="h-4 w-4 text-ug-yellow" />
              Quick Actions
            </h2>
            <div className="mt-4 space-y-2">
              <Link
                to="/report"
                className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-800/30 px-4 py-3 text-sm font-medium text-slate-300 transition-all hover:border-slate-700 hover:bg-slate-800/60"
              >
                <AlertTriangle className="h-4 w-4 text-ug-yellow" />
                Submit an anonymous report
                <ArrowRight className="ml-auto h-3.5 w-3.5 text-slate-600" />
              </Link>
              <Link
                to="/track"
                className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-800/30 px-4 py-3 text-sm font-medium text-slate-300 transition-all hover:border-slate-700 hover:bg-slate-800/60"
              >
                <Search className="h-4 w-4 text-blue-400" />
                Track an existing case
                <ArrowRight className="ml-auto h-3.5 w-3.5 text-slate-600" />
              </Link>
              <Link
                to="/analytics"
                className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-800/30 px-4 py-3 text-sm font-medium text-slate-300 transition-all hover:border-slate-700 hover:bg-slate-800/60"
              >
                <BarChart3 className="h-4 w-4 text-emerald-400" />
                View transparency data
                <ArrowRight className="ml-auto h-3.5 w-3.5 text-slate-600" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/60 px-5 py-4">
        <div className="flex items-center justify-between text-xs text-slate-600">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><Clock className="h-3 w-3 text-ug-yellow" /> Last updated: 24 May 2026</span>
            <span className="flex items-center gap-1.5"><Users className="h-3 w-3 text-ug-yellow" /> 100% anonymous submissions</span>
          </div>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50" />
            System operational
          </span>
        </div>
      </div>
    </div>
  )
}
