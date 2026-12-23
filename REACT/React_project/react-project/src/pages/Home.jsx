import React from 'react'
import HomeLinks from '../links/HomeLinks'

const Home = () => {
  return (
    <section className="py-3 sm:py-6">
      <div className="text-center mb-10 sm:mb-12 animate-fade-in-up">
        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-[#be185d] via-[#ec4899] to-[#f472b6] bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(236,72,153,0.25)]">
          REACT PROJECTS
        </h2>
        <div className="mx-auto mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#f9a8d4] via-[#ec4899] to-[#db2777] shadow-sm shadow-pink-300/70" />
      </div>

      <HomeLinks />
    </section>
  )
}

export default Home
