import { useState } from "react";
import { motion } from "framer-motion";

function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [twoFA, setTwoFA] = useState(false);
  const [theme, setTheme] = useState("indigo");

  const themeColors = {
    indigo: "bg-indigo-600",
    blue: "bg-blue-600",
    green: "bg-green-600",
  };
  
  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-100"} min-h-screen p-6`}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-5xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 space-y-10"
      >
        <h2 className="text-3xl font-bold">⚙ Settings</h2>

        {/* Profile Settings */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Profile Settings</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <input className="p-3 border rounded-lg" placeholder="Full Name" />
            <input className="p-3 border rounded-lg" placeholder="Email" />
            <input className="p-3 border rounded-lg" placeholder="Phone" />
            <input type="file" className="p-3 border rounded-lg" />
          </div>
        </div>

        {/* Appearance */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Appearance</h3>

          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between mb-4">
            <span>Dark Mode</span>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-12 h-6 flex items-center rounded-full p-1 ${
                darkMode ? "bg-green-500" : "bg-gray-400"
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform ${
                  darkMode ? "translate-x-6" : ""
                } transition`}
              />
            </button>
          </div>

          {/* Theme Selector */}
          <div className="flex gap-4">
            {Object.keys(themeColors).map((color) => (
              <button
                key={color}
                onClick={() => setTheme(color)}
                className={`w-8 h-8 rounded-full ${themeColors[color]} border-2 ${
                  theme === color ? "border-black" : ""
                }`}
              />
            ))}
          </div>
        </div>

        {/* Security Section */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Security</h3>

          {/* Change Password */}
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <input type="password" placeholder="Current Password" className="p-3 border rounded-lg" />
            <input type="password" placeholder="New Password" className="p-3 border rounded-lg" />
            <input type="password" placeholder="Confirm Password" className="p-3 border rounded-lg" />
          </div>

          {/* Enable 2FA */}
          <div className="flex items-center justify-between mb-4">
            <span>Enable 2FA</span>
            <button
              onClick={() => setTwoFA(!twoFA)}
              className={`w-12 h-6 flex items-center rounded-full p-1 ${
                twoFA ? "bg-green-500" : "bg-gray-400"
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform ${
                  twoFA ? "translate-x-6" : ""
                } transition`}
              />
            </button>
          </div>

          {/* Login Activity */}
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <p>🖥 Windows - Bangalore - 2 hours ago</p>
            <p>📱 Mobile - Chennai - Yesterday</p>
          </div>

          {/* Logout All Devices */}
          <button className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
            Logout from all devices
          </button>
        </div>

        {/* Save Button */}
        <button className="px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700">
          Save Changes
        </button>
      </motion.div>
    </div>
  );
}

export default Settings;