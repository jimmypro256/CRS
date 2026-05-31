import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Search, Shield, Clock, AlertTriangle, CheckCircle,
  FileText, MessageSquare, Upload, ArrowRight, ExternalLink,
} from 'lucide-react'
import { mockCases } from '../data/mockData'

const statusColors = {
  Submitted: 'border-slate-600 bg-slate-800/50 text-slate-300',
  Verified: 'border-blue-500/30 bg-blue-500/10 text-blue-400',
  'Under Investigation': 'border-ug-yellow/30 bg-ug-yellow/10 text-ug-yellow',
  'Closed - Referred for Prosecution': 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
  'Dismissed - Insufficient Evidence': 'border-red-500/30 bg-red-500/10 text-red-400',
}

const timeline = [
  { stage: 'Report Submitted', date: '2026-05-10', desc: 'Report received and encrypted.' },
  { stage: 'Initial Review', date: '2026-05-12', desc: 'Assigned to intake officer for assessment.' },
  { stage: 'Evidence Processing', date: '2026-05-14', desc: 'Uploaded evidence analyzed and verified.' },
  { stage: 'Under Investigation', date: '2026-05-18', desc: 'Active investigation ongoing.' },
]

export default function TrackCase() {
  const [searchParams] = useSearchParams()
  const [hash, setHash] = useState(searchParams.get('hash') || '')
  const [searched, setSearched] = useState(!!searchParams.get('hash'))
  const [caseData, setCaseData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => { if (searchParams.get('hash')) handleSearch(searchParams.get('hash')) }, [])

  const handleSearch = (value) => {
    const q = (value || hash).trim().toUpperCase()
    if (!q) { setError('Enter a tracking hash.'); return }
    const found = mockCases.find((c) => c.id === q)
    if (found) { setCaseData(found); setError('') }
    else { setCaseData(null); setError('No case found with this tracking hash.') }
    setSearched(true)
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-6">
      <div className="mb-5">
        <h1 className="text-xl font-black text-white">Track Case</h1>
        <p className="mt-0.5 text-sm text-slate-500">Enter the tracking hash from your report submission.</p>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input type="text" value={hash} onChange={(e) => setHash(e.target.value.toUpperCase())} onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="CRS-2026-X9B2-L7K4"
            className="w-full rounded-lg border border-slate-700 bg-slate-800/50 py-2.5 pl-10 pr-3 font-mono text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-ug-yellow focus:ring-1 focus:ring-ug-yellow/20" />
        </div>
        <button onClick={() => handleSearch()} className="rounded-lg bg-ug-yellow px-5 py-2.5 text-xs font-bold text-ug-black transition-all hover:bg-ug-yellow/90">Track</button>
      </div>

      {error && (
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-400">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" /> {error}
        </div>
      )}

      {caseData && (
        <div className="mt-5 animate-fade-in space-y-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Case Reference</p>
                <code className="mt-1.5 inline-block rounded-lg bg-slate-950 px-3 py-1.5 font-mono text-xs font-bold tracking-widest text-ug-yellow shadow-inner">{caseData.id}</code>
              </div>
              <span className={`rounded-lg border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${statusColors[caseData.status] || 'border-slate-700 bg-slate-800 text-slate-400'}`}>{caseData.status}</span>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {[
                { label: 'Category', value: caseData.category },
                { label: 'MDA / Agency', value: caseData.mda },
                { label: 'District', value: caseData.district },
                { label: 'Filed', value: caseData.date },
                { label: 'Priority', value: caseData.priority },
                { label: 'Evidence', value: `${caseData.evidenceCount} file(s)` },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-slate-800 bg-slate-800/30 px-3 py-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{item.label}</p>
                  <p className="mt-0.5 text-xs font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5">
            <h3 className="flex items-center gap-2 text-xs font-bold text-white"><FileText className="h-3.5 w-3.5 text-ug-yellow" /> Case Summary</h3>
            <p className="mt-3 text-xs leading-relaxed text-slate-300">{caseData.summary}</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5">
            <h3 className="flex items-center gap-2 text-xs font-bold text-white"><Clock className="h-3.5 w-3.5 text-ug-yellow" /> Timeline</h3>
            <div className="relative mt-4 pl-7">
              <div className="absolute left-3 top-2 h-[calc(100%-16px)] w-px bg-slate-800" />
              {timeline.map((t, i) => (
                <div key={i} className="relative mb-5 last:mb-0">
                  <div className="absolute -left-7 flex h-5 w-5 items-center justify-center rounded-full border-2 border-slate-800 bg-slate-900">
                    <CheckCircle className="h-2.5 w-2.5 text-emerald-400" />
                  </div>
                  <p className="text-xs font-bold text-white">{t.stage}</p>
                  <p className="font-mono text-[10px] text-slate-500">{t.date}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5">
            <h3 className="flex items-center gap-2 text-xs font-bold text-white"><MessageSquare className="h-3.5 w-3.5 text-ug-yellow" /> Secure Messaging</h3>
            <p className="mt-1 text-xs text-slate-400">Investigators may send anonymous messages. Check back with your hash.</p>
            <div className="mt-3 rounded-lg border border-slate-800 bg-slate-800/20 px-4 py-6 text-center">
              <MessageSquare className="mx-auto h-5 w-5 text-slate-600" />
              <p className="mt-1 text-xs text-slate-500">No new messages.</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5">
            <h3 className="flex items-center gap-2 text-xs font-bold text-white"><Upload className="h-3.5 w-3.5 text-ug-yellow" /> Upload Additional Evidence</h3>
            <p className="mt-1 text-xs text-slate-400">Add more evidence using your tracking hash.</p>
            <button className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-ug-yellow px-4 py-2 text-xs font-bold text-ug-black transition-all hover:bg-ug-yellow/90">
              <Upload className="h-3 w-3" /> Upload Files
            </button>
          </div>
        </div>
      )}

      {searched && !caseData && !error && (
        <div className="mt-8 animate-fade-in text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-800">
            <Search className="h-6 w-6 text-slate-600" />
          </div>
          <p className="mt-3 text-sm text-slate-500">No results found for this hash.</p>
        </div>
      )}
    </div>
  )
}
