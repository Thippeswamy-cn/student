import { useState } from "react";
import { motion } from "framer-motion";
import PrincipalNavbar from "../../components/PrincipalNavbar";
import PrincipalSidebar from "../../components/PrincipalSidebar";
import {
  FaUsers,
  FaChalkboardTeacher,
  FaCalendarAlt,
  FaBullhorn,
  FaPlus,
  FaSearch
} from "react-icons/fa";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

function PrincipalDashboard() {

  const stats = [
    { title: "Students", value: "1240", icon: <FaUsers /> },
    { title: "Teachers", value: "85", icon: <FaChalkboardTeacher /> },
    { title: "Events", value: "6", icon: <FaCalendarAlt /> },
    { title: "Announcements", value: "4", icon: <FaBullhorn /> }
  ];

  const studentGrowth = [
    { year: "2019", students: 600 },
    { year: "2020", students: 750 },
    { year: "2021", students: 900 },
    { year: "2022", students: 1050 },
    { year: "2023", students: 1180 },
    { year: "2024", students: 1240 }
  ];

  const [students, setStudents] = useState([
    {
      name: "Rahul Sharma",
      admission: "ADM2023001",
      mobile: "9876543210",
      facility: "Hostel",
      status: "Active",
      payment: "Paid"
    },
    {
      name: "Priya Singh",
      admission: "ADM2023002",
      mobile: "9123456780",
      facility: "Transport",
      status: "Active",
      payment: "Pending"
    }
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredStudents = students.filter((student) => {

    const matchSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.admission.toLowerCase().includes(search.toLowerCase());

    if (filter === "All") return matchSearch;
    if (filter === "Active") return matchSearch && student.status === "Active";
    if (filter === "Paid") return matchSearch && student.payment === "Paid";
    if (filter === "Pending") return matchSearch && student.payment === "Pending";

    return matchSearch;
  });

  const [showForm, setShowForm] = useState(false);

  const [newStudent, setNewStudent] = useState({
    name: "",
    admission: "",
    mobile: "",
    facility: "",
    status: "Active",
    payment: "Pending"
  });

  const handleChange = (e) => {
    setNewStudent({
      ...newStudent,
      [e.target.name]: e.target.value
    });
  };

  const addStudent = () => {
    setStudents([...students, newStudent]);
    setShowForm(false);
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100">

      <PrincipalSidebar />

      <div className="flex-1 ml-64">

        <PrincipalNavbar />

        <div className="p-8">

          {/* Title */}

          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold mb-8 text-gray-700"
          >
            Hello Mr. Deshpande 👋
          </motion.h1>

          {/* Stats Cards */}

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

            {stats.map((stat, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{
                  scale: 1.1,
                  rotate: 1
                }}
                transition={{ delay: index * 0.2 }}
                className="bg-white shadow-xl rounded-xl p-6 flex justify-between items-center"
              >

                <div>
                  <p className="text-gray-500">{stat.title}</p>
                  <h2 className="text-2xl font-bold">{stat.value}</h2>
                </div>

                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 1 }}
                  className="text-indigo-600 text-3xl"
                >
                  {stat.icon}
                </motion.div>

              </motion.div>

            ))}

          </div>

          {/* Chart */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white shadow-lg rounded-xl p-6 mb-10"
          >

            <h2 className="text-xl font-semibold mb-4">
              Student Growth
            </h2>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={studentGrowth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="students" stroke="#6366f1" strokeWidth={3}/>
              </LineChart>
            </ResponsiveContainer>

          </motion.div>

          {/* Student Table */}

          <div className="bg-white shadow-xl rounded-xl p-6">

            <div className="flex justify-between mb-6">

              <h2 className="text-xl font-bold">
                Student Management
              </h2>

              <button
                onClick={() => setShowForm(true)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-2"
              >
                <FaPlus /> Add Student
              </button>

            </div>

            {/* Search + Filter */}

            <div className="flex gap-4 mb-6">

              <div className="flex items-center border rounded-lg px-3 w-64">

                <FaSearch className="text-gray-400" />

                <input
                  type="text"
                  placeholder="Search student..."
                  className="p-2 outline-none w-full"
                  onChange={(e) => setSearch(e.target.value)}
                />

              </div>

              <select
                onChange={(e) => setFilter(e.target.value)}
                className="border p-2 rounded-lg"
              >
                <option>All</option>
                <option>Active</option>
                <option>Paid</option>
                <option>Pending</option>
              </select>

            </div>

            <table className="w-full text-left">

              <thead>

                <tr className="bg-indigo-600 text-white">

                  <th className="p-3">Student</th>
                  <th className="p-3">Admission</th>
                  <th className="p-3">Mobile</th>
                  <th className="p-3">Facility</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Payment</th>

                </tr>

              </thead>

              <tbody>

                {filteredStudents.map((s, index) => (

                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="p-3 font-medium">{s.name}</td>
                    <td className="p-3">{s.admission}</td>
                    <td className="p-3">{s.mobile}</td>
                    <td className="p-3">{s.facility}</td>

                    <td className="p-3">{s.status}</td>

                    <td className="p-3">

                      {s.payment === "Paid" ? (
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                          Paid
                        </span>
                      ) : (
                        <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
                          Pending
                        </span>
                      )}

                    </td>

                  </motion.tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default PrincipalDashboard;