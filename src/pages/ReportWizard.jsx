import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Shield, AlertTriangle, Upload, CheckCircle, Copy,
  ArrowLeft, ArrowRight, Lock, FileText, MapPin,
  Building2, Calendar, User, Image, Paperclip, Download, Info, X,
} from 'lucide-react'
import { mdas, districts, categories } from '../data/mockData'

const steps = [
  { num: 1, label: 'Privacy', icon: Shield },
  { num: 2, label: 'Details', icon: FileText },
  { num: 3, label: 'Evidence', icon: Upload },
  { num: 4, label: 'Token', icon: CheckCircle },
]

export default function ReportWizard() {
  const [step, setStep] = useState(1)
  const [anonymityChoice, setAnonymityChoice] = useState(null)
  const [form, setForm] = useState({ category: '', mda: '', district: '', date: '', narrative: '' })
  const [files, setFiles] = useState([])
  const [submitted, setSubmitted] = useState(false)
  const [trackingHash, setTrackingHash] = useState('')
  const [copied, setCopied] = useState(false)
  const fileRef = useRef(null)
  const navigate = useNavigate()

  const generateHash = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    const rand = (n) => Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
    return `CRS-2026-${rand(4)}-${rand(4)}`
  }

  const handleSubmit = () => { setTrackingHash(generateHash()); setSubmitted(true); setStep(4) }

  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(trackingHash); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch {
      const ta = document.createElement('textarea'); ta.value = trackingHash; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); setCopied(true); setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleFileChange = (e) => setFiles((prev) => [...prev, ...Array.from(e.target.files)].slice(0, 5))
  const removeFile = (i) => setFiles((prev) => prev.filter((_, idx) => idx !== i))
  const handleDrop = (e) => { e.preventDefault(); setFiles((prev) => [...prev, ...Array.from(e.dataTransfer.files)].slice(0, 5)) }

  const canProceed = () => {
    switch (step) {
      case 1: return anonymityChoice !== null
      case 2: return form.category && form.mda && form.district && form.narrative.length >= 20
      default: return true
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-6">
      <div className="mb-5">
        <h1 className="text-xl font-black text-white">Submit a Report</h1>
        <p className="mt-0.5 text-sm text-slate-500">All fields optional except where marked. Identity never stored.</p>
      </div>

      {!submitted && (
        <div className="mb-5 flex items-center justify-between">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold transition-all ${
                  step > s.num ? 'bg-ug-yellow text-ug-black' :
                  step === s.num ? 'bg-ug-yellow/10 text-ug-yellow ring-1 ring-ug-yellow/30' :
                  'bg-slate-800 text-slate-600'
                }`}>
                  {step > s.num ? <CheckCircle className="h-4 w-4" /> : <s.icon className="h-3.5 w-3.5" />}
                </div>
                <span className={`mt-1.5 font-mono text-[10px] font-bold tracking-wider ${step >= s.num ? 'text-ug-yellow' : 'text-slate-600'}`}>{s.label}</span>
              </div>
              {i < steps.length - 1 && <div className={`mx-2 h-px w-10 sm:w-16 ${step > s.num ? 'bg-ug-yellow/50' : 'bg-slate-800'}`} />}
            </div>
          ))}
        </div>
      )}

      <div className="rounded-xl border border-slate-800 bg-slate-900/80">
        {!submitted && step === 1 && (
          <div className="animate-fade-in p-6">
            <div className="mb-5 flex items-start gap-3 rounded-lg border border-ug-yellow/10 bg-ug-yellow/5 px-4 py-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-ug-yellow" />
              <div className="text-xs text-slate-400">
                <p className="font-bold text-white">Protected by the Whistleblowers Protection Act, 2010.</p>
                <p className="mt-0.5">Submit completely anonymously. No personal data collected.</p>
              </div>
            </div>
            <h2 className="text-sm font-bold text-white">Privacy Level</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {[
                { key: 'anonymous', icon: Shield, title: 'Anonymous', desc: 'No account, email, or phone.', tag: 'Fully encrypted', tagColor: 'text-emerald-400' },
                { key: 'contact', icon: User, title: 'Contact', desc: 'Encrypted message for investigators.', tag: 'End-to-end encrypted', tagColor: 'text-ug-yellow', badge: 'Optional' },
              ].map((opt) => (
                <button key={opt.key} onClick={() => setAnonymityChoice(opt.key)}
                  className={`rounded-lg border p-4 text-left transition-all ${anonymityChoice === opt.key ? 'border-ug-yellow bg-ug-yellow/5 ring-1 ring-ug-yellow/20' : 'border-slate-700 bg-slate-800/30 hover:border-slate-600'}`}>
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${anonymityChoice === opt.key ? 'bg-ug-yellow text-ug-black' : 'bg-slate-800 text-slate-500'}`}>
                    <opt.icon className="h-4 w-4" />
                  </div>
                  <h3 className={`mt-3 text-sm font-bold ${anonymityChoice === opt.key ? 'text-ug-yellow' : 'text-white'}`}>
                    {opt.title} {opt.badge && <span className="rounded border border-slate-600 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">{opt.badge}</span>}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">{opt.desc}</p>
                  <div className={`mt-2 flex items-center gap-1 text-xs ${opt.tagColor}`}><Lock className="h-3 w-3" /> {opt.tag}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {!submitted && step === 2 && (
          <div className="animate-fade-in p-6">
            <h2 className="text-sm font-bold text-white">Incident Details</h2>
            <p className="mt-0.5 text-xs text-slate-500">More detail helps investigators act faster.</p>
            <div className="mt-4 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 text-xs font-bold text-slate-300">Category <span className="text-red-400">*</span></label>
                  <div className="relative">
                    <AlertTriangle className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                    <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full appearance-none rounded-lg border border-slate-700 bg-slate-800/50 py-2 pl-9 pr-8 text-xs text-white outline-none transition focus:border-ug-yellow focus:ring-1 focus:ring-ug-yellow/20">
                      <option value="" className="bg-slate-900">Select category...</option>
                      {categories.map((c) => <option key={c} value={c} className="bg-slate-900">{c}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1 text-xs font-bold text-slate-300">MDA / Agency <span className="text-red-400">*</span></label>
                  <div className="relative">
                    <Building2 className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                    <select value={form.mda} onChange={(e) => setForm({ ...form, mda: e.target.value })}
                      className="w-full appearance-none rounded-lg border border-slate-700 bg-slate-800/50 py-2 pl-9 pr-8 text-xs text-white outline-none transition focus:border-ug-yellow focus:ring-1 focus:ring-ug-yellow/20">
                      <option value="" className="bg-slate-900">Select MDA...</option>
                      {mdas.map((m) => <option key={m} value={m} className="bg-slate-900">{m}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 text-xs font-bold text-slate-300">District <span className="text-red-400">*</span></label>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                    <select value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })}
                      className="w-full appearance-none rounded-lg border border-slate-700 bg-slate-800/50 py-2 pl-9 pr-8 text-xs text-white outline-none transition focus:border-ug-yellow focus:ring-1 focus:ring-ug-yellow/20">
                      <option value="" className="bg-slate-900">Select district...</option>
                      {districts.map((d) => <option key={d} value={d} className="bg-slate-900">{d}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1 text-xs font-bold text-slate-300">Date of Incident</label>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                    <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full rounded-lg border border-slate-700 bg-slate-800/50 py-2 pl-9 pr-3 text-xs text-white outline-none transition focus:border-ug-yellow focus:ring-1 focus:ring-ug-yellow/20 [color-scheme:dark]" />
                  </div>
                </div>
              </div>
              <div>
                <label className="mb-1 text-xs font-bold text-slate-300">Description <span className="text-red-400">*</span></label>
                <textarea rows={5} value={form.narrative} onChange={(e) => setForm({ ...form, narrative: e.target.value })}
                  placeholder="Who was involved? What happened? When and where? Witnesses? Evidence?"
                  className="w-full rounded-lg border border-slate-700 bg-slate-800/50 p-3 text-xs text-white outline-none transition placeholder:text-slate-600 focus:border-ug-yellow focus:ring-1 focus:ring-ug-yellow/20" />
                <div className="mt-1 flex justify-between text-[10px]">
                  <span className="text-slate-600">Min 20 characters</span>
                  <span className={`font-mono font-bold ${form.narrative.length >= 20 ? 'text-emerald-400' : 'text-slate-500'}`}>{form.narrative.length}/20</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {!submitted && step === 3 && (
          <div className="animate-fade-in p-6">
            <h2 className="text-sm font-bold text-white">Upload Evidence</h2>
            <p className="mt-0.5 text-xs text-slate-500">Photos, documents, or recordings. EXIF stripped. Max 5 files.</p>
            <div onDragOver={(e) => e.preventDefault()} onDrop={handleDrop} onClick={() => fileRef.current?.click()}
              className="mt-4 cursor-pointer rounded-lg border-2 border-dashed border-slate-700 bg-slate-800/20 p-8 text-center transition-all hover:border-ug-yellow/40 hover:bg-ug-yellow/5">
              <input ref={fileRef} type="file" multiple accept="image/*,.pdf,.doc,.docx,.mp3,.mp4,.m4a,.wav" onChange={handleFileChange} className="hidden" />
              <Upload className="mx-auto h-8 w-8 text-slate-600" />
              <p className="mt-2 text-xs font-bold text-slate-300">Drop files or click to browse</p>
              <p className="text-[10px] text-slate-600">PDF, Images, Audio, Video &mdash; max 20MB each</p>
            </div>
            {files.length > 0 && (
              <div className="mt-3 space-y-1.5">
                {files.map((f, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800/30 px-3 py-2">
                    <div className="flex items-center gap-2">
                      {f.type.startsWith('image/') ? <Image className="h-3.5 w-3.5 text-ug-yellow" /> : <Paperclip className="h-3.5 w-3.5 text-slate-500" />}
                      <span className="text-xs text-slate-200">{f.name}</span>
                      <span className="text-[10px] text-slate-600">({(f.size / 1024 / 1024).toFixed(1)}MB)</span>
                    </div>
                    <button onClick={() => removeFile(i)} className="text-red-400 hover:text-red-300"><X className="h-3 w-3" /></button>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-4 flex items-start gap-2 rounded-lg border border-ug-yellow/10 bg-ug-yellow/5 px-3 py-2">
              <Lock className="mt-0.5 h-3 w-3 shrink-0 text-ug-yellow" />
              <p className="text-[10px] text-slate-500">Files encrypted before upload. GPS and personal metadata stripped from images.</p>
            </div>
          </div>
        )}

        {submitted && step === 4 && (
          <div className="animate-fade-in p-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 ring-1 ring-emerald-500/30">
              <CheckCircle className="h-7 w-7 text-emerald-400" />
            </div>
            <h2 className="mt-4 text-lg font-black text-white">Report Submitted</h2>
            <p className="mt-1 text-xs text-slate-400">Anonymously submitted to the Inspectorate of Government.</p>
            <div className="mt-6 rounded-lg border border-slate-700 bg-slate-800/50 p-5">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Tracking Hash</p>
              <div className="mt-2 flex items-center justify-center gap-2">
                <code className="rounded-lg bg-slate-950 px-4 py-2.5 font-mono text-sm font-bold tracking-widest text-ug-yellow shadow-inner">{trackingHash}</code>
                <button onClick={handleCopy} className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-slate-400 transition-all hover:border-ug-yellow hover:text-ug-yellow">
                  {copied ? <CheckCircle className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
              <p className="mt-2 text-[10px] font-medium text-slate-500">Save this hash. It cannot be recovered if lost.</p>
            </div>
            <div className="mt-4 rounded-lg border border-ug-yellow/10 bg-ug-yellow/5 p-3">
              <p className="text-[11px] font-bold text-white">Download or copy your hash now</p>
              <p className="text-[10px] text-slate-500">Without it, you cannot track your case or message investigators.</p>
            </div>
            <div className="mt-5 flex items-center justify-center gap-2">
              <button onClick={handleCopy} className="inline-flex items-center gap-1.5 rounded-lg bg-ug-yellow px-4 py-2 text-xs font-bold text-ug-black transition-all hover:bg-ug-yellow/90">
                <Copy className="h-3 w-3" />{copied ? 'Copied' : 'Copy Hash'}
              </button>
              <button onClick={() => navigate('/track?hash=' + trackingHash)} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-xs font-bold text-white transition-all hover:bg-slate-700">
                Track Case <ArrowRight className="h-3 w-3" />
              </button>
            </div>
            <p className="mt-5 font-mono text-[10px] text-slate-600">{trackingHash} &bull; Submitted to IGG &bull; Pending Review</p>
          </div>
        )}

        {!submitted && (
          <div className="flex items-center justify-between border-t border-slate-800 px-6 py-4">
            <button onClick={() => step > 1 ? setStep(step - 1) : navigate('/')} className="inline-flex items-center gap-1 text-xs font-bold text-slate-400 transition-colors hover:text-white">
              <ArrowLeft className="h-3 w-3" />{step === 1 ? 'Cancel' : 'Back'}
            </button>
            {step < 3 ? (
              <button onClick={() => setStep(step + 1)} disabled={!canProceed()} className="inline-flex items-center gap-1.5 rounded-lg bg-ug-yellow px-4 py-2 text-xs font-bold text-ug-black transition-all hover:bg-ug-yellow/90 disabled:cursor-not-allowed disabled:opacity-30">
                Continue <ArrowRight className="h-3 w-3" />
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={!canProceed()} className="inline-flex items-center gap-1.5 rounded-lg bg-ug-yellow px-5 py-2 text-xs font-bold text-ug-black transition-all hover:bg-ug-yellow/90 disabled:cursor-not-allowed disabled:opacity-30">
                <Lock className="h-3 w-3" /> Submit Report
              </button>
            )}
          </div>
        )}
      </div>

      {!submitted && (
        <div className="mt-4 flex items-center justify-center gap-3 text-[10px] text-slate-600">
          <Lock className="h-3 w-3 text-ug-yellow" />
          <span>256-bit encrypted</span>
          <span className="h-1 w-1 rounded-full bg-slate-700" />
          <span>No IP logging</span>
          <span className="h-1 w-1 rounded-full bg-slate-700" />
          <span>No cookies</span>
        </div>
      )}
    </div>
  )
}
