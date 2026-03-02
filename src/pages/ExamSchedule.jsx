import { motion } from "framer-motion";

const exams = [
  {
    subject: "Mathematics",
    date: "25 March 2026",
    time: "10:00 AM",
    status: "Upcoming",
  },
  {
    subject: "Physics",
    date: "28 March 2026",
    time: "2:00 PM",
    status: "Upcoming",
  },
  {
    subject: "Chemistry",
    date: "15 March 2026",
    time: "9:00 AM",
    status: "Completed",
  },
];

function ExamSchedule() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8"
      >
        <h2 className="text-3xl font-bold mb-6 text-gray-700">
          📅 Exam Schedule
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-indigo-600 text-white">
                <th className="p-3 text-left">Subject</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Time</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {exams.map((exam, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-3">{exam.subject}</td>
                  <td className="p-3">{exam.date}</td>
                  <td className="p-3">{exam.time}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        exam.status === "Upcoming"
                          ? "bg-green-100 text-green-600"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {exam.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

export default ExamSchedule;