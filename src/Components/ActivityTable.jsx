function ActivityTable() {
  return (
    <div className="bg-[#111827] p-6 rounded-2xl border border-[#1f2937]">
      <h3 className="mb-4 text-gray-400">Recent Activities</h3>

      <table className="w-full text-left text-sm">
        <thead className="text-gray-500">
          <tr>
            <th>Course</th>
            <th>Activity</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody className="text-gray-300">
          <tr className="border-t border-[#1f2937]">
            <td>Math</td>
            <td>Assignment Submitted</td>
            <td>12 Dec</td>
            <td className="text-green-400">Completed</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default ActivityTable;