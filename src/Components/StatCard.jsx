import { motion } from "framer-motion";

function StatCard({ title, value }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="bg-[#111827] p-6 rounded-2xl border border-[#1f2937] shadow-lg"
    >
      <p className="text-gray-400">{title}</p>
      <h3 className="text-2xl font-bold mt-2 text-blue-400">
        {value}
      </h3>
    </motion.div>
  );
}

export default StatCard;