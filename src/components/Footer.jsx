import { Link } from 'react-router-dom'
import { Shield, Lock, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ug-yellow">
                <Shield className="h-4 w-4 text-ug-black" />
              </div>
              <span className="font-mono text-sm font-bold tracking-wider text-white">CRS</span>
              <span className="text-[10px] font-bold tracking-widest text-ug-yellow uppercase">Uganda</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Uganda Corruption Reporting System. Secure, anonymous whistleblowing
              platform in partnership with the Inspectorate of Government (IGG).
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-ug-yellow">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/report" className="block text-xs text-slate-500 transition-colors hover:text-ug-yellow">Submit Report</Link>
              <Link to="/track" className="block text-xs text-slate-500 transition-colors hover:text-ug-yellow">Track Your Case</Link>
              <Link to="/analytics" className="block text-xs text-slate-500 transition-colors hover:text-ug-yellow">Public Data</Link>
              <a href="#" className="block text-xs text-slate-500 transition-colors hover:text-ug-yellow">Privacy Policy</a>
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-ug-yellow">Oversight Bodies</h4>
            <div className="space-y-2 text-xs text-slate-500">
              <p>Inspectorate of Government (IGG)</p>
              <p>State House Anti-Corruption Unit</p>
              <p>Directorate of Public Prosecutions</p>
              <p>Uganda Police - CID</p>
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-ug-yellow">Contact</h4>
            <div className="space-y-2.5 text-xs text-slate-500">
              <p className="flex items-center gap-2"><Mail className="h-3 w-3 text-ug-yellow" /> igg@corruptionreport.ug</p>
              <p className="flex items-center gap-2"><Phone className="h-3 w-3 text-ug-yellow" /> 0800-000-000 (Toll Free)</p>
              <p className="flex items-center gap-2"><MapPin className="h-3 w-3 text-ug-yellow" /> Kampala, Uganda</p>
              <p className="flex items-center gap-2"><Lock className="h-3 w-3 text-ug-yellow" /> 256-bit Encrypted</p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-[11px] text-slate-600">
          &copy; 2026 Uganda Corruption Reporting System. All reports treated with strict confidentiality.
        </div>
      </div>
    </footer>
  )
}
