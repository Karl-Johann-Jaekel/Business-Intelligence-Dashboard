import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  CalendarDays,
  Rocket,
  Briefcase,
  Coins,
  Brain,
  TrendingUp
} from 'lucide-react'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/kalender', label: 'Börsenkalender', icon: CalendarDays },
  { to: '/ipos', label: 'IPO-Tracker', icon: Rocket },
  { to: '/portfolio', label: 'Portfolio', icon: Briefcase },
  { to: '/dividenden', label: 'Dividenden', icon: Coins },
  { to: '/insights', label: 'KI-Insights', icon: Brain }
]

export default function Sidebar() {
  return (
    <aside className="w-64 bg-bg-soft border-r border-border-subtle flex flex-col sticky top-0 h-screen">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-border-subtle flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand to-up flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-white" strokeWidth={2.5} />
        </div>
        <div>
          <div className="font-display font-bold text-white text-lg leading-none">Stockmarked</div>
          <div className="text-[10px] font-mono tracking-widest text-brand-glow mt-0.5">AI · INTELLIGENCE</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-brand/15 text-brand-glow shadow-glow'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-bg-hover'
              }`
            }
          >
            <Icon className="w-4.5 h-4.5" size={18} strokeWidth={2} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-border-subtle">
        <div className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Version 0.1 · Local</div>
        <div className="text-xs text-slate-400 mt-1">Daten sind simuliert</div>
      </div>
    </aside>
  )
}
