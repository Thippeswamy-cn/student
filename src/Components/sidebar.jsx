import { NavLink } from "react-router-dom";
import { FaChartPie, FaUserGraduate, FaBook } from "react-icons/fa";

function Sidebar() {
  return (
    <div className="w-64 bg-[#111827] p-6 space-y-8 min-h-screen">

      <h1 className="text-2xl font-bold text-blue-500">
        StudentPanel
      </h1>

      <nav className="space-y-4 text-gray-400">

        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition ${
              isActive
                ? "bg-blue-600 text-white"
                : "hover:bg-[#1f2937] hover:text-white"
            }`
          }
        >
          <FaChartPie />
          Dashboard
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition ${
              isActive
                ? "bg-blue-600 text-white"
                : "hover:bg-[#1f2937] hover:text-white"
            }`
          }
        >
          <FaUserGraduate />
          Profile
        </NavLink>

        <NavLink
          to="/exams"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition ${
              isActive
                ? "bg-blue-600 text-white"
                : "hover:bg-[#1f2937] hover:text-white"
            }`
          }
          
        >
          <FaBook />
          Exams
        </NavLink>
        <NavLink
          to="/events"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition ${
              isActive
                ? "bg-blue-600 text-white"
                : "hover:bg-[#1f2937] hover:text-white"
            }`
          }
        >
          <FaBook />
          Events
        </NavLink>

        <NavLink
          to="/teachers"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition ${
              isActive
                ? "bg-blue-600 text-white"
                : "hover:bg-[#1f2937] hover:text-white"
            }`
          }
        >
          <FaUserGraduate />
          Teachers
        </NavLink>
      </nav>
    </div>
  );
}

export default Sidebar;