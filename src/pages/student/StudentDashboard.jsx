import { Link, Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaHome,
  FaUser,
  FaCalendarAlt,
  FaChalkboardTeacher,
  FaCog
} from "react-icons/fa";

function StudentDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <motion.div
        initial={{ x: -120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-64 bg-indigo-900 text-white p-6 shadow-2xl"
      >

        <h2 className="text-2xl font-bold mb-10 text-center">
          🎓 Student Portal
        </h2>

        <nav className="space-y-4">

          <Link
            to="/student/dashboard"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-700 transition"
          >
            <FaHome />
            Dashboard
          </Link>

          <Link
            to="/student/profile"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-700 transition"
          >
            <FaUser />
            Profile
          </Link>

          <Link
            to="/student/events"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-700 transition"
          >
            <FaCalendarAlt />
            Events
          </Link>

          <Link
            to="/student/teachers"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-700 transition"
          >
            <FaChalkboardTeacher />
            Teachers
          </Link>

          <Link
            to="/student/settings"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-700 transition"
          >
            <FaCog />
            Settings
          </Link>

        </nav>

      </motion.div>

      {/* Main Content */}
      <div className="flex-1 p-8 bg-gray-50">

        {/* Top Header */}
        <div className="bg-white shadow-md rounded-xl p-4 mb-6 flex justify-between items-center">

          <h1 className="text-xl font-semibold text-gray-700">
            Welcome Back 👋
          </h1>

          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
            S
          </div>

        </div>

        {/* Page content */}
        <Outlet />

      </div>

    </div>
  );
}

export default StudentDashboard;