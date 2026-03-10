import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Reports() {

  const data = [
    { year: "2019", students: 600 },
    { year: "2020", students: 750 },
    { year: "2021", students: 900 },
    { year: "2022", students: 1050 },
    { year: "2023", students: 1180 },
    { year: "2024", students: 1240 }
  ];

  return (
    <div>

      <h1 className="text-2xl font-bold mb-6">
        Reports & Analytics
      </h1>

      <div className="bg-white shadow rounded p-6">

        <h2 className="mb-4 font-semibold">
          Student Growth
        </h2>

        <ResponsiveContainer width="100%" height={300}>

          <LineChart data={data}>

            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />

            <Line
              type="monotone"
              dataKey="students"
              stroke="#4f46e5"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default Reports;