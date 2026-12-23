import Day04Links from '../../links/Day04Links'

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4 shadow-lg">
      <h2 className="text-2xl font-bold text-cyan-400">Student Portal</h2>
      <Day04Links />
    </nav>
  )
}

export default Navbar
