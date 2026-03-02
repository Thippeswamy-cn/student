import { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaEdit } from "react-icons/fa";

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
    <div className="min-h-screen bg-[#0f172a] text-white p-8">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto bg-[#111827] rounded-2xl border border-[#1f2937] p-8 shadow-lg"
      >

        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center gap-10">

          {/* Profile Image */}
          <div className="relative">
            <motion.img
              whileHover={{ scale: 1.05 }}
              src={profile.image}
              alt="Profile"
              className="w-44 h-44 rounded-full border-4 border-blue-500 shadow-lg object-cover"
            />

            {isEditing && (
              <label className="absolute bottom-0 right-0 bg-blue-600 p-2 rounded-full cursor-pointer">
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
                  className="w-full bg-[#1f2937] p-2 rounded border border-[#273549]"
                />

                <input
                  type="text"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  className="w-full bg-[#1f2937] p-2 rounded border border-[#273549]"
                />

                <input
                  type="text"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  className="w-full bg-[#1f2937] p-2 rounded border border-[#273549]"
                />

                <input
                  type="text"
                  name="location"
                  value={profile.location}
                  onChange={handleChange}
                  className="w-full bg-[#1f2937] p-2 rounded border border-[#273549]"
                />
              </>
            ) : (
              <>
                <h2 className="text-3xl font-bold">{profile.name}</h2>

                <div className="space-y-3 text-gray-300">
                  <p className="flex items-center gap-3">
                    <FaEnvelope className="text-blue-400" />
                    {profile.email}
                  </p>
                  <p className="flex items-center gap-3">
                    <FaPhone className="text-blue-400" />
                    {profile.phone}
                  </p>
                  <p className="flex items-center gap-3">
                    <FaMapMarkerAlt className="text-blue-400" />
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
                    className="px-6 py-2 bg-green-600 rounded-lg hover:bg-green-700 transition"
                  >
                    Save
                  </button>

                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-6 py-2 bg-red-600 rounded-lg hover:bg-red-700 transition"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-6 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                >
                  <FaEdit />
                  Edit Profile
                </button>
              )}
            </div>

          </div>
        </div>

      </motion.div>
    </div>
  );
}

export default Profile;