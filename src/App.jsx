import { Routes, Route } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { HomePage } from './pages/HomePage'
import { IntakeWizard } from './pages/IntakeWizard'
import { Dashboard } from './pages/Dashboard'
import { Templates } from './pages/Templates'
import { Analytics } from './pages/Analytics'
import { Pricing } from './pages/Pricing'

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/intake" element={<IntakeWizard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/pricing" element={<Pricing />} />
      </Routes>
    </AppShell>
  )
}

export default App