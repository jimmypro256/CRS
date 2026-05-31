import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function AppLayout() {
  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />
      <div className="ml-60 flex flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b border-slate-800 bg-slate-900/50 px-6 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-500">Corruption Reporting System</span>
            <span className="h-3 w-px bg-slate-800" />
            <span className="text-xs text-slate-600">Uganda</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-slate-800 bg-slate-800/50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
              System Online
            </span>
          </div>
        </header>
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
