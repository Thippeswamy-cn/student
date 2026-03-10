import { useState } from "react";

function Teachers() {

  const [teachers, setTeachers] = useState([
    { id: 1, name: "Dr. Mehta", subject: "Data Structures" },
    { id: 2, name: "Prof. Sharma", subject: "Mathematics" },
    { id: 3, name: "Dr. Khan", subject: "Networks" },
  ]);

  return (
    <div>

      <h1 className="text-2xl font-bold mb-6">
        Teacher Management
      </h1>

      <table className="w-full bg-white shadow rounded">

        <thead className="bg-gray-100">

          <tr>
            <th className="p-3 text-left">Teacher</th>
            <th>Subject</th>
          </tr>

        </thead>

        <tbody>

          {teachers.map((t) => (

            <tr key={t.id} className="border-b">

              <td className="p-3">{t.name}</td>
              <td>{t.subject}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Teachers;