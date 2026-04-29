import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import Header from './Header.jsx'

// Rahmen-Layout, das jede Seite umschließt
// - Sidebar: links, Navigation
// - Header: oben, Marktstatus + Uhr
// - Outlet: hier werden die jeweiligen Seiten gerendert (aus App.jsx)
export default function Layout() {
  return (
    <div className="min-h-screen bg-bg text-slate-100 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-6 lg:p-8 overflow-x-hidden">
          <div className="fade-in" key={Math.random()}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
