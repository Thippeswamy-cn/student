import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaEdit,
  FaBell,
  FaBook,
  FaAward
} from "react-icons/fa";

function Profile() {

  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Swamy",
    email: "swamy@email.com",
    phone: "+91 9876543210",
    location: "Bangalore, India",
    image: "https://i.pravatar.cc/200",
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfile({ ...profile, image: imageUrl });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-100 via-purple-100 to-blue-100 p-10">

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl p-8"
      >

        {/* Header */}
        <div className="flex justify-between items-center mb-8">

          <h1 className="text-2xl font-bold text-indigo-700">
            Student Profile
          </h1>

          <div className="relative">
            <FaBell className="text-xl text-gray-500 hover:text-indigo-600 cursor-pointer"/>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
              3
            </span>
          </div>

        </div>

        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center gap-10">

          {/* Profile Image */}
          <div className="relative">

            <motion.img
              whileHover={{ scale: 1.1 }}
              src={profile.image}
              alt="Profile"
              className="w-44 h-44 rounded-full border-4 border-indigo-500 shadow-xl object-cover"
            />

            <span className="absolute bottom-3 right-3 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></span>

            {isEditing && (
              <label className="absolute bottom-0 right-0 bg-indigo-600 text-white p-2 rounded-full cursor-pointer hover:bg-indigo-700">
                <FaEdit />
                <input
                  type="file"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </label>
            )}

          </div>

          {/* Info */}
          <div className="flex-1 space-y-4">

            {isEditing ? (
              <>
                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />

                <input
                  type="text"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />

                <input
                  type="text"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />

                <input
                  type="text"
                  name="location"
                  value={profile.location}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </>
            ) : (
              <>
                <h2 className="text-3xl font-bold text-gray-800">
                  {profile.name}
                </h2>

                <div className="space-y-3 text-gray-600">

                  <p className="flex items-center gap-3">
                    <FaEnvelope className="text-indigo-500"/>
                    {profile.email}
                  </p>

                  <p className="flex items-center gap-3">
                    <FaPhone className="text-indigo-500"/>
                    {profile.phone}
                  </p>

                  <p className="flex items-center gap-3">
                    <FaMapMarkerAlt className="text-indigo-500"/>
                    {profile.location}
                  </p>

                </div>
              </>
            )}

            {/* Buttons */}
            <div className="flex gap-4 mt-4">

              {isEditing ? (
                <>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Save
                  </button>

                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2"
                >
                  <FaEdit />
                  Edit Profile
                </button>
              )}

            </div>

          </div>

        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-indigo-600 text-white rounded-xl p-6 text-center shadow-lg"
          >
            <FaBook className="text-2xl mx-auto mb-2"/>
            <p className="text-xl font-bold">6</p>
            <p>Courses</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-indigo-600 text-white rounded-xl p-6 text-center shadow-lg"
          >
            <FaAward className="text-2xl mx-auto mb-2"/>
            <p className="text-xl font-bold">3</p>
            <p>Achievements</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-indigo-600 text-white rounded-xl p-6 text-center shadow-lg"
          >
            <FaBell className="text-2xl mx-auto mb-2"/>
            <p className="text-xl font-bold">5</p>
            <p>Notifications</p>
          </motion.div>

        </div>

      </motion.div>

    </div>
  );
}

export default Profile;