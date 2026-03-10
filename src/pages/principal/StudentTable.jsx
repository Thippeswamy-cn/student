import { FaEdit, FaTrash } from "react-icons/fa";

function StudentTable() {

  const students = [
    {
      name: "Rahul Sharma",
      admission: "A1023",
      mobile: "9876543210",
      facilities: "Hostel",
      status: "Active",
      payment: "Paid"
    },
    {
      name: "Ananya Singh",
      admission: "A1024",
      mobile: "9876543211",
      facilities: "Transport",
      status: "Active",
      payment: "Pending"
    },
    {
      name: "Karan Patel",
      admission: "A1025",
      mobile: "9876543212",
      facilities: "Hostel + Mess",
      status: "Inactive",
      payment: "Paid"
    }
  ];

  return (
    <div className="bg-white shadow-lg rounded-xl p-4 mt-6">

      <h2 className="text-xl font-bold mb-4">Students</h2>

      <table className="w-full text-left border-collapse">

        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">Student</th>
            <th className="p-3">Admission Number</th>
            <th className="p-3">Mobile</th>
            <th className="p-3">Facilities</th>
            <th className="p-3">Status</th>
            <th className="p-3">Actions</th>
            <th className="p-3">Payment</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student, index) => (
            <tr key={index} className="border-b hover:bg-gray-50">

              <td className="p-3">{student.name}</td>
              <td className="p-3">{student.admission}</td>
              <td className="p-3">{student.mobile}</td>
              <td className="p-3">{student.facilities}</td>

              <td className="p-3">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                  {student.status}
                </span>
              </td>

              <td className="p-3 flex gap-3">
                <FaEdit className="cursor-pointer text-blue-500"/>
                <FaTrash className="cursor-pointer text-red-500"/>
              </td>

              <td className="p-3">{student.payment}</td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default StudentTable;