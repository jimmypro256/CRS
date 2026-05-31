import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  AlertTriangle,
  Search,
  BarChart3,
  Shield,
  Users,
  Scale,
  ChevronLeft,
  FileText,
  Settings,
  HelpCircle,
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/report', label: 'New Report', icon: AlertTriangle },
  { to: '/track', label: 'Track Case', icon: Search },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/admin', label: 'Admin Panel', icon: Shield },
]

const bottomItems = [
  { to: '#', label: 'Settings', icon: Settings },
  { to: '#', label: 'Help', icon: HelpCircle },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-slate-800 bg-slate-950 transition-all duration-200 ${
        collapsed ? 'w-16' : 'w-60'
      }`}
    >
      <div className="flex h-14 items-center justify-between border-b border-slate-800 px-4">
        {!collapsed && (
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ug-yellow">
              <Shield className="h-4 w-4 text-ug-black" />
            </div>
            <div>
              <span className="font-mono text-xs font-bold tracking-wider text-white">CRS</span>
              <span className="ml-1.5 text-[9px] font-bold tracking-widest text-ug-yellow uppercase">Uganda</span>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-ug-yellow">
            <Shield className="h-4 w-4 text-ug-black" />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`rounded-lg p-1.5 text-slate-600 transition-colors hover:bg-slate-800 hover:text-white ${
            collapsed ? 'mx-auto mt-2' : ''
          }`}
        >
          <ChevronLeft className={`h-4 w-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? 'bg-ug-yellow text-ug-black shadow-sm'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              } ${collapsed ? 'justify-center px-0' : ''}`
            }
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-800 px-2 py-3">
        {bottomItems.map((item) => (
          <a
            key={item.label}
            href={item.to}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition-all hover:bg-slate-800 hover:text-white ${
              collapsed ? 'justify-center px-0' : ''
            }`}
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </a>
        ))}
        {!collapsed && (
          <div className="mt-4 border-t border-slate-800 pt-4">
            <div className="flex items-center gap-2.5 px-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-ug-yellow/10 text-[10px] font-bold text-ug-yellow ring-1 ring-ug-yellow/20">
                A
              </div>
              <div className="text-xs">
                <p className="font-medium text-white">Admin User</p>
                <p className="text-slate-500">IGG Investigator</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
