import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  Shield,
  FileText,
  Search,
  TrendingUp,
  Scale,
  CheckCircle,
  ArrowRight,
  Lock,
  Eye,
  MessageSquare,
  Users,
} from 'lucide-react'

const stats = [
  { label: 'Reports Filed', value: '297', icon: FileText, change: '+12% this month' },
  { label: 'Under Investigation', value: '84', icon: Search, change: '28% of total' },
  { label: 'Closed / Prosecuted', value: '63', icon: Scale, change: '21% resolution rate' },
  { label: 'UGX Recovered', value: '2.4B', icon: TrendingUp, change: 'Whistleblower rewards paid' },
]

const steps = [
  { num: '01', icon: Shield, title: 'Stay Anonymous', desc: 'No account, email, or phone number required. Your identity is fully protected under the Whistleblowers Protection Act, 2010.' },
  { num: '02', icon: FileText, title: 'Submit Evidence', desc: 'Provide details and upload documents or media. All EXIF metadata is stripped automatically before storage.' },
  { num: '03', icon: Search, title: 'Get Tracking Hash', desc: 'Receive a unique 16-character code to track your case progress anonymously. Save it carefully.' },
  { num: '04', icon: CheckCircle, title: 'Follow Up', desc: 'Use your hash to check status, reply to investigator queries, and upload additional evidence at any time.' },
]

const features = [
  {
    icon: Lock,
    title: 'Zero-Knowledge Submission',
    desc: 'Submit reports without creating any account. No personal data is stored on our servers.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
    border: 'border-emerald-400/20',
  },
  {
    icon: Eye,
    title: 'Auto PII Redaction',
    desc: 'Our system automatically detects and redacts personal information before reports reach investigators.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/20',
  },
  {
    icon: MessageSquare,
    title: 'Anonymous Investigator Chat',
    desc: 'Communicate with investigators securely through our anonymous messaging system using only your case hash.',
    color: 'text-violet-400',
    bg: 'bg-violet-400/10',
    border: 'border-violet-400/20',
  },
]

export default function Home() {
  return (
    <div className="text-slate-100">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-crs-900">
        <div className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(252,209,22,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(252,209,22,0.04) 1px,transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(252,209,22,0.07),transparent)]" />

        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ug-yellow/25 bg-ug-yellow/8 px-4 py-1.5">
              <AlertTriangle className="h-3.5 w-3.5 text-ug-yellow" />
              <span className="text-xs font-semibold tracking-widest text-ug-yellow uppercase">
                Secure · Anonymous · Protected by Law
              </span>
            </div>

            <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl" style={{ letterSpacing: '-0.04em' }}>
              Report Corruption{' '}
              <br />
              <span className="text-ug-yellow">in Uganda</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-slate-400 max-w-xl mx-auto">
              A secure, anonymous platform for citizens to report corruption to the Inspectorate
              of Government. Your identity is protected every step of the way.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/report"
                className="inline-flex items-center gap-2.5 rounded-xl bg-ug-yellow px-8 py-3.5 text-base font-bold text-crs-900 transition-all hover:brightness-110 active:scale-95"
              >
                <AlertTriangle className="h-5 w-5" />
                Submit Anonymous Report
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/track"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-8 py-3.5 text-base font-semibold text-slate-200 transition-all hover:bg-white/10 hover:text-white"
              >
                <Search className="h-5 w-5" />
                Track Your Case
              </Link>
            </div>
          </div>

          {/* Stats row */}
          <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/8 bg-white/4 p-5 backdrop-blur-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-ug-yellow/10 p-2 border border-ug-yellow/20">
                    <s.icon className="h-4 w-4 text-ug-yellow" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-white" style={{ letterSpacing: '-0.03em' }}>{s.value}</p>
                    <p className="text-xs text-slate-400">{s.label}</p>
                  </div>
                </div>
                <p className="mt-3 text-[11px] text-slate-500 border-t border-white/6 pt-2">{s.change}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-widest text-ug-yellow uppercase mb-3">How It Works</p>
          <h2 className="text-4xl font-black text-white" style={{ letterSpacing: '-0.03em' }}>Four Steps to Safe Reporting</h2>
          <p className="mt-3 text-slate-400">No account required. No personal data stored.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="group relative rounded-2xl border border-white/8 bg-crs-800 p-6 transition-all hover:border-ug-yellow/30 hover:bg-crs-800/80"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ug-yellow/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" />
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-black tracking-widest text-ug-yellow/60 uppercase">{s.num}</span>
                <div className="rounded-lg bg-ug-yellow/10 p-2 border border-ug-yellow/15">
                  <s.icon className="h-4 w-4 text-ug-yellow" />
                </div>
              </div>
              <h3 className="font-bold text-white mb-2" style={{ letterSpacing: '-0.01em' }}>{s.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Why Use CRS ── */}
      <section className="border-t border-white/6 bg-crs-800/50">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold tracking-widest text-ug-yellow uppercase mb-4">Why Use CRS</p>
              <h2 className="text-4xl font-black text-white mb-5" style={{ letterSpacing: '-0.03em' }}>
                Protected.{' '}
                <span className="text-ug-yellow">Anonymous.</span>{' '}
                Effective.
              </h2>
              <p className="text-slate-400 leading-relaxed mb-8">
                The Corruption Reporting System is built specifically for Uganda's unique context.
                Every report is automatically routed to the correct investigative body, with full
                legal protection for whistleblowers under the Whistleblowers Protection Act, 2010.
              </p>
              <div className="space-y-4">
                {features.map((f) => (
                  <div key={f.title} className={`flex gap-4 rounded-xl border ${f.border} ${f.bg} p-4`}>
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5`}>
                      <f.icon className={`h-5 w-5 ${f.color}`} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white text-sm mb-1">{f.title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Protection card */}
            <div className="rounded-2xl border border-white/8 bg-crs-900 p-8">
              <div className="flex items-center gap-3 border-b border-white/8 pb-5 mb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400/10 border border-emerald-400/20">
                  <Users className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Whistleblower Protection</p>
                  <p className="text-xs text-slate-500">Under Ugandan Law</p>
                </div>
                <div className="ml-auto">
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-emerald-400 uppercase">Active</span>
                </div>
              </div>
              <ul className="space-y-3.5">
                {[
                  '100% anonymous submissions',
                  '256-bit encryption on all data',
                  'Protected by Whistleblowers Act, 2010',
                  'Eligible for up to 5% asset recovery reward',
                  'Secure two-way investigator chat',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 border border-emerald-400/20">
                      <CheckCircle className="h-3 w-3 text-emerald-400" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-white/6">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Lock className="h-3.5 w-3.5" />
                  <span>No registration · No personal data collected · No IP logging</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-ug-yellow/20 bg-crs-800 p-12 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(252,209,22,0.06),transparent)]" />
          <div className="relative">
            <h2 className="text-4xl font-black text-white mb-4" style={{ letterSpacing: '-0.03em' }}>Ready to Make a Difference?</h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto">
              Every report matters. Your information could help recover public funds and bring
              corrupt officials to justice.
            </p>
            <Link
              to="/report"
              className="inline-flex items-center gap-2.5 rounded-xl bg-ug-yellow px-10 py-4 text-base font-black text-crs-900 transition-all hover:brightness-110 active:scale-95"
            >
              <AlertTriangle className="h-5 w-5" />
              Submit Your Report Now
              <ArrowRight className="h-5 w-5" />
            </Link>
            <p className="mt-5 text-xs text-slate-500">No registration needed · No personal data collected</p>
          </div>
        </div>
      </section>
    </div>
  )
}