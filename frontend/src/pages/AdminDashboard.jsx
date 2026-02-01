import React from "react";
import Navbar from "../components/NavBar";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaPlus, FaUserShield } from "react-icons/fa";

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />

      <div className="pt-24 max-w-6xl mx-auto px-6">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-extrabold mb-2"
        >
          Admin Dashboard <span className="inline-block ml-2"><FaUserShield /></span>
        </motion.h1>

        <p className="text-gray-400 mb-10">
          Manage VoiceGym content (Breathing & Speech exercises).
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-lg"
          >
            <h2 className="text-2xl font-bold mb-2">Breathing Content</h2>
            <p className="text-gray-400 mb-6">
              Add / delete breathing exercises and phases.
            </p>

            <Link
              to="/breathing"
              className="inline-flex items-center gap-2 px-6 py-2 rounded-lg
                         bg-linear-to-r from-purple-500 to-pink-500
                         hover:shadow-xl transition"
            >
              <FaPlus /> Manage Breathing
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-lg"
          >
            <h2 className="text-2xl font-bold mb-2">Speech Content</h2>
            <p className="text-gray-400 mb-6">
              Add / delete speech exercises.
            </p>

            <Link
              to="/speech"
              className="inline-flex items-center gap-2 px-6 py-2 rounded-lg
                         bg-linear-to-r from-purple-500 to-pink-500
                         hover:shadow-xl transition"
            >
              <FaPlus /> Manage Speech
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
