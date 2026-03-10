import { motion } from "framer-motion";

const teachers = [
  {
    name: "Dr. Rajesh Kumar",
    subject: "Mathematics",
    email: "rajesh@college.edu",
    phone: "+91 9000000001",
  },
  {
    name: "Prof. Anjali Sharma",
    subject: "Computer Science",
    email: "anjali@college.edu",
    phone: "+91 9000000002",
  },
  {
    name: "Mr. Arjun Reddy",
    subject: "Physics",
    email: "arjun@college.edu",
    phone: "+91 9000000003",
  },
];

function Teachers() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-8">

      <h2 className="text-3xl font-bold mb-8">
        Teachers
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {teachers.map((teacher, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -6 }}
            className="bg-[#111827] p-6 rounded-2xl border border-[#1f2937] shadow-md"
          >
            <img
              src={`https://i.pravatar.cc/150?img=${index + 10}`}
              alt="teacher"
              className="w-20 h-20 rounded-full mb-4 border-2 border-blue-500"
            />

            <h3 className="text-lg font-semibold">
              {teacher.name}
            </h3>

            <p className="text-blue-400 text-sm mb-2">
              {teacher.subject}
            </p>

            <p className="text-gray-400 text-sm">
              📧 {teacher.email}
            </p>

            <p className="text-gray-400 text-sm mb-4">
              📞 {teacher.phone}
            </p>

            <button className="w-full bg-blue-600 py-2 rounded-lg hover:bg-blue-700 transition">
              View Profile
            </button>
          </motion.div>
        ))}

      </div>
    </div>
  );
}

export default Teachers;