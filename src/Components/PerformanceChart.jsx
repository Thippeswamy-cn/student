import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", marks: 70 },
  { month: "Feb", marks: 75 },
  { month: "Mar", marks: 80 },
  { month: "Apr", marks: 78 },
  { month: "May", marks: 85 },
];

function PerformanceChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-[#111827] p-6 rounded-2xl border border-[#1f2937]"
    >
      {/* Title */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold">
          Performance Overview
        </h3>
        <p className="text-sm text-gray-400">
          Monthly academic performance trend
        </p>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="month" stroke="#94a3b8" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="marks"
            stroke="#3b82f6"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export default PerformanceChart;