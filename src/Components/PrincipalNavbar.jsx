import { FaUserShield } from "react-icons/fa";

function PrincipalNavbar() {
  return (

    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">

      <h1 className="text-xl font-bold text-indigo-700 flex items-center gap-2">
        <FaUserShield />
        Principal Dashboard
      </h1>

      <button className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600">
        Logout
      </button>

    </nav>

  );
}

export default PrincipalNavbar;