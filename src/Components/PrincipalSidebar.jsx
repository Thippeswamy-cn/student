import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaTachometerAlt,
  FaUsers,
  FaChalkboardTeacher,
  FaChartBar,
  FaBullhorn
} from "react-icons/fa";

function PrincipalSidebar() {

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  return (

    <motion.div
      initial={{ x: -200 }}
      animate={{ x: 0 }}
      className="w-64 h-screen bg-indigo-700 text-white p-6 fixed top-0 left-0"
    >

      <h1 className="text-2xl font-bold mb-10">
        Principal Panel
      </h1>

      <nav className="flex flex-col gap-6 text-lg">

        <motion.div variants={item}>
          <Link to="/principal/dashboard" className="flex items-center gap-3 hover:text-yellow-300">
            <FaTachometerAlt /> Dashboard
          </Link>
        </motion.div>

        <motion.div variants={item}>
          <Link to="/principal/students" className="flex items-center gap-3 hover:text-yellow-300">
            <FaUsers /> Students
          </Link>
        </motion.div>

        <motion.div variants={item}>
          <Link to="/principal/teachers" className="flex items-center gap-3 hover:text-yellow-300">
            <FaChalkboardTeacher /> Teachers
          </Link>
        </motion.div>

        <motion.div variants={item}>
          <Link to="/principal/reports" className="flex items-center gap-3 hover:text-yellow-300">
            <FaChartBar /> Reports
          </Link>
        </motion.div>

        <motion.div variants={item}>
          <Link to="/principal/announcements" className="flex items-center gap-3 hover:text-yellow-300">
            <FaBullhorn /> Announcements
          </Link>
        </motion.div>

      </nav>

    </motion.div>

  );
}

export default PrincipalSidebar;