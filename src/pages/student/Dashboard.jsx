import { motion } from "framer-motion";
import { FaUserGraduate, FaCalendarAlt, FaBook } from "react-icons/fa";

function Dashboard() {
  const cards = [
    {
      title: "Attendance",
      value: "92%",
      icon: <FaUserGraduate />,
      color: "bg-blue-500",
    },
    {
      title: "Upcoming Exams",
      value: "3",
      icon: <FaBook />,
      color: "bg-green-500",
    },
    {
      title: "Events",
      value: "2",
      icon: <FaCalendarAlt />,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="p-6">

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-8"
      >
        Welcome Back 👋
      </motion.h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {cards.map((card, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="bg-white shadow-xl rounded-xl p-6 flex items-center justify-between"
          >

            <div>
              <h2 className="text-gray-500">{card.title}</h2>
              <p className="text-3xl font-bold">{card.value}</p>
            </div>

            <div
              className={`${card.color} text-white text-2xl p-4 rounded-full`}
            >
              {card.icon}
            </div>

          </motion.div>
        ))}

      </div>

      {/* Announcement Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-white shadow-xl rounded-xl p-6 mt-8"
      >

        <h2 className="text-xl font-semibold mb-4">
          📢 Announcements
        </h2>

        <ul className="space-y-3 text-gray-600">

          <li className="border-b pb-2">
            Midterm exams start from March 20.
          </li>

          <li className="border-b pb-2">
            Cultural fest registrations open now.
          </li>

          <li className="border-b pb-2">
            New books added to the library.
          </li>

        </ul>

      </motion.div>

    </div>
  );
}

export default Dashboard;