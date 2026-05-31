import { useState } from 'react'
import {
  BarChart as BarChartIcon, TrendingUp, MapPin, FileText, Shield,
  Scale, AlertTriangle, ArrowUpRight, Download, Building2, Search, Flag,
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area,
} from 'recharts'
import { monthlyData, districtHeatmap } from '../data/mockData'

const overviewStats = [
  { label: 'Total Reports', value: '297', icon: FileText, change: '+18.3% vs last year', accent: 'text-ug-yellow', bg: 'bg-ug-yellow/10' },
  { label: 'Investigated', value: '147', icon: Search, change: '49.5% rate', accent: 'text-blue-400', bg: 'bg-blue-500/10' },
  { label: 'Prosecutions', value: '38', icon: Scale, change: '12.8% of total', accent: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { label: 'UGX Recovered', value: '2.4B', icon: TrendingUp, change: 'UGX 120M rewards', accent: 'text-purple-400', bg: 'bg-purple-500/10' },
]

const categoryData = [
  { name: 'Bribery', value: 89 }, { name: 'Procurement', value: 67 },
  { name: 'Embezzlement', value: 54 }, { name: 'Ghost Workers', value: 31 },
  { name: 'Land Fraud', value: 28 }, { name: 'Abuse of Office', value: 18 }, { name: 'Other', value: 10 },
]

const mdaData = [
  { name: 'UNRA', reports: 42 }, { name: 'KCCA', reports: 38 }, { name: 'Police', reports: 35 },
  { name: 'Health', reports: 31 }, { name: 'Education', reports: 27 },
  { name: 'Local Gov', reports: 24 }, { name: 'Lands', reports: 19 }, { name: 'URA', reports: 16 },
]

const getHeatColor = (v) => v >= 80 ? 'bg-red-500 shadow-red-500/30' : v >= 60 ? 'bg-orange-500 shadow-orange-500/30' : v >= 40 ? 'bg-ug-yellow shadow-ug-yellow/30' : v >= 20 ? 'bg-yellow-400 shadow-yellow-400/30' : 'bg-emerald-500 shadow-emerald-500/30'

const chartColors = { axis: '#475569', grid: '#1e293b', tooltipBg: '#1e293b', tooltipBorder: '#334155' }

export default function Analytics() {
  const [chartView, setChartView] = useState('bar')

  return (
    <div className="mx-auto max-w-7xl px-6 py-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-white">Transparency Dashboard</h1>
          <p className="mt-0.5 text-sm text-slate-500">Public data on corruption reports across Uganda</p>
        </div>
        <button className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/50 px-3.5 py-2 text-xs font-bold text-slate-300 transition-all hover:border-slate-600 hover:bg-slate-700">
          <Download className="h-3.5 w-3.5" /> Export
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overviewStats.map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 transition-all hover:border-slate-700">
            <div className="flex items-center justify-between">
              <div className={`rounded-lg ${s.bg} p-2.5 ring-1 ring-inset ring-white/5`}><s.icon className={`h-4 w-4 ${s.accent}`} /></div>
              <span className={`flex items-center gap-0.5 text-xs font-bold ${s.change.startsWith('+') ? 'text-emerald-400' : 'text-slate-500'}`}>
                {s.change.startsWith('+') && <ArrowUpRight className="h-3 w-3" />}{s.change}
              </span>
            </div>
            <p className="mt-3 text-3xl font-black text-white">{s.value}</p>
            <p className="text-sm font-medium text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white">Monthly Trends</h3>
            <div className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 p-0.5">
              {['bar', 'line', 'area'].map((v) => (
                <button key={v} onClick={() => setChartView(v)}
                  className={`rounded-md px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-all ${chartView === v ? 'bg-ug-yellow text-ug-black' : 'text-slate-500 hover:text-white'}`}>{v}</button>
              ))}
            </div>
          </div>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              {chartView === 'bar' ? (
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: chartColors.axis }} />
                  <YAxis tick={{ fontSize: 11, fill: chartColors.axis }} />
                  <Tooltip contentStyle={{ background: chartColors.tooltipBg, border: `1px solid ${chartColors.tooltipBorder}`, borderRadius: '8px', fontSize: '12px', color: '#fff' }} />
                  <Bar dataKey="reports" name="Filed" fill="#fcd116" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="verified" name="Verified" fill="#60a5fa" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="closed" name="Closed" fill="#34d399" radius={[3, 3, 0, 0]} />
                </BarChart>
              ) : chartView === 'line' ? (
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: chartColors.axis }} />
                  <YAxis tick={{ fontSize: 11, fill: chartColors.axis }} />
                  <Tooltip contentStyle={{ background: chartColors.tooltipBg, border: `1px solid ${chartColors.tooltipBorder}`, borderRadius: '8px', color: '#fff' }} />
                  <Line type="monotone" dataKey="reports" name="Filed" stroke="#fcd116" strokeWidth={2} dot={{ fill: '#fcd116', r: 3 }} />
                  <Line type="monotone" dataKey="verified" name="Verified" stroke="#60a5fa" strokeWidth={2} dot={{ fill: '#60a5fa', r: 3 }} />
                  <Line type="monotone" dataKey="closed" name="Closed" stroke="#34d399" strokeWidth={2} dot={{ fill: '#34d399', r: 3 }} />
                </LineChart>
              ) : (
                <AreaChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: chartColors.axis }} />
                  <YAxis tick={{ fontSize: 11, fill: chartColors.axis }} />
                  <Tooltip contentStyle={{ background: chartColors.tooltipBg, border: `1px solid ${chartColors.tooltipBorder}`, borderRadius: '8px', color: '#fff' }} />
                  <Area type="monotone" dataKey="reports" name="Filed" stroke="#fcd116" fill="#fcd116" fillOpacity={0.12} strokeWidth={2} />
                  <Area type="monotone" dataKey="verified" name="Verified" stroke="#60a5fa" fill="#60a5fa" fillOpacity={0.12} strokeWidth={2} />
                  <Area type="monotone" dataKey="closed" name="Closed" stroke="#34d399" fill="#34d399" fillOpacity={0.12} strokeWidth={2} />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5">
          <h3 className="flex items-center gap-2 text-xs font-bold text-white"><AlertTriangle className="h-3.5 w-3.5 text-ug-yellow" /> By Category</h3>
          <div className="mt-4 space-y-3.5">
            {categoryData.map((c) => (
              <div key={c.name}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="text-slate-300">{c.name}</span>
                  <span className="font-mono font-bold text-white">{c.value}</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full rounded-full bg-gradient-to-r from-ug-yellow to-yellow-400 transition-all duration-700"
                    style={{ width: `${(c.value / Math.max(...categoryData.map((d) => d.value))) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5">
          <h3 className="flex items-center gap-2 text-xs font-bold text-white"><Building2 className="h-3.5 w-3.5 text-ug-yellow" /> Top MDAs</h3>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mdaData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                <XAxis type="number" tick={{ fontSize: 11, fill: chartColors.axis }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: chartColors.axis }} width={75} />
                <Tooltip contentStyle={{ background: chartColors.tooltipBg, border: `1px solid ${chartColors.tooltipBorder}`, borderRadius: '8px', color: '#fff' }} />
                <Bar dataKey="reports" fill="#fcd116" radius={[0, 3, 3, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5">
          <h3 className="flex items-center gap-2 text-xs font-bold text-white"><MapPin className="h-3.5 w-3.5 text-ug-yellow" /> Density by District</h3>
          <p className="mt-1 text-[10px] text-slate-500">Heatmap based on report volume</p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {districtHeatmap.map((d) => (
              <div key={d.district} className="rounded-lg border border-slate-800 bg-slate-800/30 p-3 text-center transition-all hover:border-slate-700">
                <div className={`mx-auto h-7 w-7 rounded-full shadow-lg ${getHeatColor(d.value)}`} />
                <p className="mt-1.5 text-[10px] font-bold text-white">{d.district}</p>
                <p className="font-mono text-[9px] text-slate-500">{d.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-center gap-3 text-[9px] text-slate-600">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500 shadow-sm" />Low</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-yellow-400 shadow-sm" />Med</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-ug-yellow shadow-sm" />High</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-500 shadow-sm" />Crit</span>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/80 p-5">
        <h3 className="flex items-center gap-2 text-xs font-bold text-white"><Shield className="h-3.5 w-3.5 text-ug-yellow" /> System Metrics</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          {[
            { label: 'Avg Response', value: '4.2d', desc: 'To initial review' },
            { label: 'Avg Investigation', value: '47d', desc: 'To resolution' },
            { label: 'Reward Rate', value: '5%', desc: 'Of recovered assets' },
            { label: 'Anonymous Rate', value: '100%', desc: 'No ID disclosure', highlight: true },
          ].map((m) => (
            <div key={m.label} className={`rounded-lg border ${m.highlight ? 'border-ug-yellow/30 bg-ug-yellow/5' : 'border-slate-800 bg-slate-800/30'} p-3.5`}>
              <p className={`text-xl font-black ${m.highlight ? 'text-ug-yellow' : 'text-white'}`}>{m.value}</p>
              <p className="text-xs font-bold text-slate-300">{m.label}</p>
              <p className="text-[10px] text-slate-600">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
