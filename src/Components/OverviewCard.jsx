import { motion } from "framer-motion";

function OverviewCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 15 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-[#111827] p-6 rounded-2xl border border-[#1f2937] space-y-5"
    >
      <div>
        <h3 className="text-lg font-semibold">
          Student Summary
        </h3>
        <p className="text-sm text-gray-400">
          Current academic details
        </p>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-400">Semester</span>
          <span>5</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-400">Upcoming Exams</span>
          <span>3</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-400">Rank</span>
          <span>12</span>
        </div>
      </div>

      <button className="w-full bg-blue-600 py-2 rounded-lg hover:bg-blue-700 transition">
        View Full Report
      </button>
    </motion.div>
  );
}

export default OverviewCard;