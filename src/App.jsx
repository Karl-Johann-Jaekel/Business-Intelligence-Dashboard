import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Calendar from './pages/Calendar.jsx'
import IPOs from './pages/IPOs.jsx'
import Portfolio from './pages/Portfolio.jsx'
import Dividends from './pages/Dividends.jsx'
import Insights from './pages/Insights.jsx'

// Haupt-App-Komponente — definiert alle Seiten und ihre URL-Pfade
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="kalender" element={<Calendar />} />
        <Route path="ipos" element={<IPOs />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="dividenden" element={<Dividends />} />
        <Route path="insights" element={<Insights />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
