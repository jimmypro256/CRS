import { useState } from 'react'
import {
  FileText, Filter, Search, ChevronDown, AlertTriangle,
  CheckCircle, Clock, Eye, MessageSquare, TrendingUp, Shield, ArrowUpRight,
} from 'lucide-react'
import { mockCases } from '../data/mockData'

const statusColors = {
  Submitted: 'border-slate-600 bg-slate-800/50 text-slate-300',
  Verified: 'border-blue-500/30 bg-blue-500/10 text-blue-400',
  'Under Investigation': 'border-ug-yellow/30 bg-ug-yellow/10 text-ug-yellow',
  'Closed - Referred for Prosecution': 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
  'Dismissed - Insufficient Evidence': 'border-red-500/30 bg-red-500/10 text-red-400',
}

const adminStats = [
  { label: 'Total Cases', value: '297', icon: FileText, change: '+12 this month', accent: 'text-ug-yellow', bg: 'bg-ug-yellow/10' },
  { label: 'Pending Review', value: '43', icon: Clock, change: '14.5% of total', accent: 'text-orange-400', bg: 'bg-orange-500/10' },
  { label: 'Active Investigations', value: '84', icon: Search, change: '28.3% of total', accent: 'text-blue-400', bg: 'bg-blue-500/10' },
  { label: 'Closed Cases', value: '63', icon: CheckCircle, change: '21.2% resolved', accent: 'text-emerald-400', bg: 'bg-emerald-500/10' },
]

export default function AdminDashboard() {
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCase, setSelectedCase] = useState(null)

  const filtered = mockCases
    .filter((c) => filter === 'all' || c.status === filter)
    .filter((c) => !searchQuery || c.id.includes(searchQuery.toUpperCase()) || c.mda.toLowerCase().includes(searchQuery.toLowerCase()))

  const caseCounts = {
    total: mockCases.length,
    submitted: mockCases.filter((c) => c.status === 'Submitted').length,
    investigating: mockCases.filter((c) => c.status === 'Under Investigation').length,
    closed: mockCases.filter((c) => c.status.startsWith('Closed')).length,
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-6">
      <div className="mb-5">
        <h1 className="text-xl font-black text-white">Admin Panel</h1>
        <p className="mt-0.5 text-sm text-slate-500">Case management & triage</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {adminStats.map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 transition-all hover:border-slate-700">
            <div className="flex items-center justify-between">
              <div className={`rounded-lg ${s.bg} p-2.5 ring-1 ring-inset ring-white/5`}><s.icon className={`h-4 w-4 ${s.accent}`} /></div>
              <span className="text-2xl font-black text-white">{s.value}</span>
            </div>
            <p className="mt-2 text-sm font-medium text-slate-400">{s.label}</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-slate-600"><ArrowUpRight className="h-3 w-3 text-emerald-500" />{s.change}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-4">
        {[
          { label: 'All Cases', key: 'all', count: caseCounts.total },
          { label: 'Submitted', key: 'Submitted', count: caseCounts.submitted },
          { label: 'Investigating', key: 'Under Investigation', count: caseCounts.investigating },
          { label: 'Closed', key: 'Closed - Referred for Prosecution', count: caseCounts.closed },
        ].map((t) => (
          <button key={t.key} onClick={() => setFilter(t.key)}
            className={`rounded-xl border p-4 text-left transition-all ${filter === t.key ? 'border-ug-yellow bg-ug-yellow/10 shadow-lg shadow-ug-yellow/5' : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'}`}>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{t.label}</p>
            <p className={`mt-1 text-3xl font-black ${filter === t.key ? 'text-ug-yellow' : 'text-white'}`}>{t.count}</p>
          </button>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input type="text" placeholder="Search by case ID or MDA..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800/50 py-2.5 pl-10 pr-3 text-xs text-white outline-none transition placeholder:text-slate-600 focus:border-ug-yellow focus:ring-1 focus:ring-ug-yellow/20" />
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/50 px-3.5 py-2.5 text-xs font-bold text-slate-300 transition-all hover:border-slate-600 hover:bg-slate-700">
          <Filter className="h-3.5 w-3.5" /> Filters <ChevronDown className="h-3 w-3" />
        </button>
      </div>

      <div className="mt-4 space-y-2">
        {filtered.map((c) => (
          <div key={c.id} onClick={() => setSelectedCase(selectedCase?.id === c.id ? null : c)}
            className={`cursor-pointer rounded-xl border bg-slate-900/60 p-4 transition-all ${selectedCase?.id === c.id ? 'border-ug-yellow/50 ring-1 ring-ug-yellow/20' : 'border-slate-800 hover:border-slate-700'}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className={`hidden shrink-0 rounded-lg p-2.5 sm:block ${c.priority === 'Critical' ? 'bg-red-500/10 ring-1 ring-red-500/20' : c.priority === 'High' ? 'bg-ug-yellow/10 ring-1 ring-ug-yellow/20' : 'bg-blue-500/10 ring-1 ring-blue-500/20'}`}>
                  <AlertTriangle className={`h-4 w-4 ${c.priority === 'Critical' ? 'text-red-400' : c.priority === 'High' ? 'text-ug-yellow' : 'text-blue-400'}`} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <code className="rounded-lg bg-slate-800 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-300">{c.id}</code>
                    <span className={`rounded-lg border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${statusColors[c.status]}`}>
                      {c.status === 'Under Investigation' ? 'Investigating' : c.status.startsWith('Closed') ? 'Closed' : c.status}
                    </span>
                    <span className={`rounded-lg border px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${c.priority === 'Critical' ? 'border-red-500/30 bg-red-500/10 text-red-400' : c.priority === 'High' ? 'border-ug-yellow/30 bg-ug-yellow/10 text-ug-yellow' : 'border-blue-500/30 bg-blue-500/10 text-blue-400'}`}>
                      {c.priority}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-300">{c.mda}</p>
                  <p className="mt-0.5 text-[10px] text-slate-600">{c.district} &bull; {c.date} &bull; {c.evidenceCount} file(s)</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="rounded-lg border border-slate-700 bg-slate-800/30 p-1.5 text-slate-500 transition-all hover:border-slate-600 hover:text-white"><Eye className="h-3.5 w-3.5" /></button>
                <button className="rounded-lg border border-slate-700 bg-slate-800/30 p-1.5 text-slate-500 transition-all hover:border-slate-600 hover:text-white"><MessageSquare className="h-3.5 w-3.5" /></button>
              </div>
            </div>
            {selectedCase?.id === c.id && (
              <div className="mt-3 animate-fade-in border-t border-slate-800 pt-3">
                <p className="text-xs leading-relaxed text-slate-300">{c.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <button className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1.5 text-[10px] font-bold text-emerald-400 transition-all hover:bg-emerald-500/20"><CheckCircle className="h-3 w-3" /> Verify</button>
                  <button className="inline-flex items-center gap-1 rounded-lg border border-ug-yellow/20 bg-ug-yellow/10 px-2.5 py-1.5 text-[10px] font-bold text-ug-yellow transition-all hover:bg-ug-yellow/20"><Eye className="h-3 w-3" /> Assign</button>
                  <button className="inline-flex items-center gap-1 rounded-lg border border-blue-500/20 bg-blue-500/10 px-2.5 py-1.5 text-[10px] font-bold text-blue-400 transition-all hover:bg-blue-500/20"><MessageSquare className="h-3 w-3" /> Contact</button>
                  <button className="inline-flex items-center gap-1 rounded-lg border border-red-500/20 bg-red-500/10 px-2.5 py-1.5 text-[10px] font-bold text-red-400 transition-all hover:bg-red-500/20">Dismiss</button>
                </div>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-12 text-center">
            <FileText className="mx-auto h-8 w-8 text-slate-700" />
            <p className="mt-3 text-sm text-slate-500">No cases match your filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}
