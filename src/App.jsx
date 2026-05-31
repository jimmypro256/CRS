import { Routes, Route } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import Dashboard from './pages/Dashboard'
import ReportWizard from './pages/ReportWizard'
import TrackCase from './pages/TrackCase'
import AdminDashboard from './pages/AdminDashboard'
import Analytics from './pages/Analytics'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/report" element={<ReportWizard />} />
        <Route path="/track" element={<TrackCase />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/analytics" element={<Analytics />} />
      </Route>
    </Routes>
  )
}
