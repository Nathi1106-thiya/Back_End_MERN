
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white px-8 py-5 flex items-center justify-between shadow-lg">

      <h2 className="text-2xl font-bold text-cyan-400">
        Student Portal
      </h2>

      <div className="flex items-center gap-8">

        <Link
          to="/"
          className="hover:text-cyan-400 transition duration-300"
        >
          Home
        </Link>

        

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive
              ? "text-cyan-400 font-bold border-b-2 border-cyan-400 pb-1"
              : "hover:text-cyan-400 transition duration-300"
          }
        >
          About
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive
              ? "text-cyan-400 font-bold border-b-2 border-cyan-400 pb-1"
              : "hover:text-cyan-400 transition duration-300"
          }
        >
          Contact
        </NavLink>
        <NavLink
          to="/student"
          className={({ isActive }) =>
            isActive
              ? "text-cyan-400 font-bold border-b-2 border-cyan-400 pb-1"
              : "hover:text-cyan-400 transition duration-300"
          }
        >
          Students
        </NavLink>

      </div>
    </nav>  
  );
};

export default Navbar;
