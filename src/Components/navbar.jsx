import { FaBell } from "react-icons/fa";
import { motion } from "framer-motion";

function Navbar({ toggleTheme, darkMode }) {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="flex justify-between items-center"
    >
      <h2 className="text-2xl font-semibold">
        Dashboard
      </h2>

      <div className="flex items-center gap-6">

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="px-3 py-2 rounded-lg bg-[#1f2937] hover:bg-[#334155] transition"
        >
          {darkMode ? "☀" : "🌙"}
        </motion.button>

        <motion.div
          whileHover={{ scale: 1.2 }}
          className="text-gray-400 cursor-pointer hover:text-white transition"
        >
          <FaBell />
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3 cursor-pointer"
        >
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="w-10 h-10 rounded-full border-2 border-blue-500"
          />

          <div className="hidden sm:block">
            <p className="text-sm font-medium">Swamy</p>
            <p className="text-xs text-gray-400">Student</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default Navbar;