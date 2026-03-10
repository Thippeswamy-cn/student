import { useState } from "react";

function Announcements() {

  const [notice, setNotice] = useState("");
  const [notices, setNotices] = useState([]);

  const addNotice = () => {
    if (notice !== "") {
      setNotices([...notices, notice]);
      setNotice("");
    }
  };

  return (
    <div>

      <h1 className="text-2xl font-bold mb-6">
        Announcements
      </h1>

      <div className="flex gap-2 mb-6">

        <input
          value={notice}
          onChange={(e) => setNotice(e.target.value)}
          placeholder="Write announcement..."
          className="border p-2 rounded w-80"
        />

        <button
          onClick={addNotice}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Post
        </button>

      </div>

      <ul className="space-y-3">

        {notices.map((n, index) => (

          <li
            key={index}
            className="bg-white shadow p-3 rounded"
          >
            📢 {n}
          </li>

        ))}

      </ul>

    </div>
  );
}

export default Announcements;