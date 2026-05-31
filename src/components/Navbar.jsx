import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Shield, Menu, X, AlertTriangle } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/report', label: 'Report' },
  { to: '/track', label: 'Track Case' },
  { to: '/analytics', label: 'Transparency' },
  { to: '/admin', label: 'Admin' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur supports-[backdrop-filter]:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ug-yellow">
            <Shield className="h-5 w-5 text-ug-black" />
          </div>
          <div>
            <span className="font-mono text-sm font-bold leading-tight tracking-wider text-white">CRS</span>
            <span className="block text-[10px] font-semibold leading-tight tracking-widest text-ug-yellow uppercase">Uganda</span>
          </div>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
                pathname === l.to
                  ? 'bg-ug-yellow text-ug-black'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/report"
            className="ml-3 rounded-lg bg-ug-yellow px-4 py-2 text-sm font-bold text-ug-black transition-all hover:bg-ug-yellow/90 hover:shadow-lg hover:shadow-ug-yellow/20"
          >
            <AlertTriangle className="mr-1.5 inline-block h-4 w-4" />
            Report Now
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 pb-4 pt-2 md:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                pathname === l.to
                  ? 'bg-ug-yellow text-ug-black'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/report"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center rounded-lg bg-ug-yellow px-4 py-2.5 text-sm font-bold text-ug-black"
          >
            <AlertTriangle className="mr-1.5 h-4 w-4" />
            Report Now
          </Link>
        </div>
      )}
    </nav>
  )
}
