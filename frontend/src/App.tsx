import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import Dashboard from '@/pages/Dashboard'
import Compliance from '@/pages/Compliance'
import Sanctions from '@/pages/Sanctions'
import Documents from '@/pages/Documents'
import TradeCorridors from '@/pages/TradeCorridors'
import AuditTrail from '@/pages/AuditTrail'
import Settings from '@/pages/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/compliance" element={<Compliance />} />
          <Route path="/sanctions" element={<Sanctions />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/trade-corridors" element={<TradeCorridors />} />
          <Route path="/audit-trail" element={<AuditTrail />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  )
}
