import { motion } from "framer-motion";

const events = [
  {
    title: "AI Workshop",
    date: "25 March 2026",
    location: "Seminar Hall A",
    description: "Hands-on session on Machine Learning & AI."
  },
  {
    title: "Hackathon 2026",
    date: "5 April 2026",
    location: "Main Auditorium",
    description: "24-hour coding competition."
  },
  {
    title: "Career Guidance Seminar",
    date: "15 April 2026",
    location: "Conference Room",
    description: "Industry experts sharing career advice."
  }
];

function Events() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-8">

      <h2 className="text-3xl font-bold mb-8">
        Upcoming Events
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {events.map((event, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -5 }}
            className="bg-[#111827] p-6 rounded-2xl border border-[#1f2937]"
          >
            <h3 className="text-xl font-semibold mb-2">
              {event.title}
            </h3>

            <p className="text-gray-400 text-sm mb-2">
              📅 {event.date}
            </p>

            <p className="text-gray-400 text-sm mb-2">
              📍 {event.location}
            </p>

            <p className="text-gray-300 mb-4">
              {event.description}
            </p>

            <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Register
            </button>
          </motion.div>
        ))}

      </div>
    </div>
  );
}

export default Events;