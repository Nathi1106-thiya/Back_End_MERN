import React from 'react'
import { Link } from 'react-router-dom'
import { dayNavItems } from './AppLinks'

const HomeLinks = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
      {dayNavItems.map((item, idx) => {
        const Icon = item.icon

        return (
          <Link
            key={item.id}
            to={item.path}
            style={{ animationDelay: `${idx * 60}ms` }}
            className="animate-fade-in-up group relative flex flex-col items-center justify-center text-center border-0 rounded-3xl px-6 py-12 bg-gradient-to-br from-[#ffe0ef] via-[#ffb5d8] to-[#f472b6] shadow-[0_14px_30px_-8px_rgba(236,72,153,0.48),0_6px_14px_-4px_rgba(219,39,119,0.22)] hover:shadow-[0_28px_48px_-10px_rgba(236,72,153,0.65),0_14px_26px_-6px_rgba(190,24,93,0.34)] hover:-translate-y-2.5 hover:scale-[1.03] transition-all duration-300 ease-out overflow-hidden"
          >
            {/* Diagonal shimmer sweep on hover */}
            <span className="card-shimmer absolute inset-0 pointer-events-none" aria-hidden="true" />

            {/* Soft glowing orbs inside card */}
            <span
              className="pointer-events-none absolute -bottom-10 w-48 h-48 rounded-full bg-white/40 blur-2xl group-hover:scale-125 group-hover:bg-white/60 transition-all duration-500"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -top-12 -left-10 w-32 h-32 rounded-full bg-white/30 blur-2xl group-hover:scale-150 transition-transform duration-700"
              aria-hidden="true"
            />

            {/* Floating glass icon */}
            <div className="relative w-14 h-14 rounded-2xl bg-white/75 backdrop-blur-sm text-[#be185d] flex items-center justify-center mb-4 shadow-md group-hover:bg-[#db2777] group-hover:text-white group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-xl transition-all duration-300">
              <Icon className="w-6 h-6" />
            </div>

            {/* Day pill badge */}
            <span className="relative text-[11px] font-extrabold uppercase tracking-[0.24em] px-3.5 py-1 rounded-full mb-2.5 bg-white/70 text-[#9d174d] shadow-sm group-hover:bg-white/95 transition-all duration-300">
              {item.label}
            </span>

            {/* Project title */}
            <h2 className="relative font-display text-2xl font-bold text-[#6d1038] drop-shadow-sm group-hover:tracking-wide transition-all duration-300">
              {item.project}
            </h2>
          </Link>
        )
      })}
    </div>
  )
}

export default HomeLinks
