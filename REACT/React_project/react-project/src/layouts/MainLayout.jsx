import React from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Atom, Home as HomeIcon, ArrowLeft, ChevronRight } from 'lucide-react'
import { dayNavItems } from '../links/AppLinks'

const MainLayout = () => {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const activeDay = dayNavItems.find((item) => pathname.startsWith(item.path))
  const isHome = pathname === '/'

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1)
    } else {
      navigate('/')
    }
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#fff5f9] via-[#ffe8f2]/70 to-[#fdf2f8] text-rose-950 overflow-x-clip">
      {/* Ambient floating pink background glows */}
      <div
        className="pointer-events-none fixed -top-24 -right-24 w-96 h-96 rounded-full bg-pink-300/35 blur-3xl animate-float-slow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed bottom-0 -left-16 w-[28rem] h-[28rem] rounded-full bg-rose-200/40 blur-3xl animate-float-slow"
        style={{ animationDelay: '-4s' }}
        aria-hidden="true"
      />

      {/* Full-width Fixed Top Navbar */}
      <header className="fixed top-0 inset-x-0 z-30 h-16 bg-white/85 backdrop-blur-xl border-b border-pink-200/70 shadow-sm shadow-pink-200/40">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-3 min-w-0 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#f472b6] via-[#ec4899] to-[#db2777] flex items-center justify-center shadow-md shadow-pink-300/60 group-hover:scale-105 group-hover:rotate-6 transition-all duration-200 shrink-0">
              <Atom className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-base sm:text-xl font-bold tracking-wide bg-gradient-to-r from-[#be185d] via-[#ec4899] to-[#f472b6] bg-clip-text text-transparent truncate">
                REACT PROJECTS
              </h1>
              {!isHome && activeDay && (
                <div className="flex items-center gap-1 text-[11px] text-pink-600/90 leading-tight truncate">
                  <span>{activeDay.label}</span>
                  <ChevronRight className="w-3 h-3 text-pink-400 shrink-0" />
                  <span className="font-semibold text-rose-900 truncate">{activeDay.project}</span>
                </div>
              )}
            </div>
          </Link>

          {/* Back & Home controls when inside a page */}
          {!isHome && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-xl bg-pink-50 border border-pink-200 text-[#be185d] hover:bg-pink-100 hover:border-pink-400 hover:-translate-x-0.5 shadow-sm transition-all duration-200 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#ec4899] to-[#db2777] text-white hover:from-[#db2777] hover:to-[#be185d] shadow-sm shadow-pink-300/60 hover:shadow-md hover:shadow-pink-400/60 transition-all duration-200"
              >
                <HomeIcon className="w-4 h-4" />
                <span>Home</span>
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 pt-16 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-10 max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default MainLayout
