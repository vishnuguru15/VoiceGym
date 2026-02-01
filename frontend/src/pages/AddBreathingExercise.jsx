import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import { FaArrowLeft, FaPlus } from "react-icons/fa";

const AddBreathingExercise = () => {
  const navigate = useNavigate();

  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [difficulty, setDifficulty] = useState("Beginner");
  const [icon, setIcon] = useState("wind");
  const [color, setColor] = useState("from-cyan-400 to-blue-500");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const token = localStorage.getItem("token");
      const user = JSON.parse(localStorage.getItem("user") || "null");

      if (!token) {
        setError("No token found. Please login again.");
        return;
      }

      if (user?.role !== "ADMIN") {
        setError("Access denied. Admin only.");
        return;
      }

      // ✅ basic validation
      if (!id.trim() || !title.trim() || !description.trim() || !duration.trim()) {
        setError("Please fill all required fields.");
        return;
      }

      const payload = {
        id: id.trim(), // e.g. basic, deep, quick
        title: title.trim(),
        description: description.trim(),
        duration: duration.trim(), // e.g. "4 Seconds - 4 Seconds - 6 Seconds"
        difficulty,
        icon, // wind | leaf | bolt
        color, // tailwind classes
      };

      const res = await fetch("http://localhost:8080/api/breathing-exercises", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Failed to add exercise");
      }

      setSuccess("✅ Breathing exercise added successfully!");
      // optional: redirect after success
      setTimeout(() => navigate("/breathing"), 900);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="fixed top-0 w-full h-16 z-50">
        <Navbar />
      </div>

      <div className="pt-24 px-6 max-w-4xl mx-auto">
        {/* Back Button */}
        <motion.button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2
                     px-4 py-2 rounded-full
                     bg-gray-800/80 backdrop-blur
                     border border-gray-600
                     text-gray-200 hover:text-white
                     hover:bg-cyan-500 hover:border-cyan-400
                     shadow-lg transition-all"
          whileHover={{ scale: 1.05, x: -3 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaArrowLeft /> Back
        </motion.button>

        {/* Title */}
        <motion.h1
          className="text-4xl font-extrabold mb-2
                     bg-clip-text text-transparent
                     bg-linear-to-r from-purple-400 to-pink-500"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Add Breathing Exercise
        </motion.h1>
        <p className="text-gray-400 mb-10">
          Admin panel — add new breathing exercise content.
        </p>

        {/* Messages */}
        {error && (
          <p className="text-red-400 text-sm mb-4 text-center">{error}</p>
        )}
        {success && (
          <p className="text-green-400 text-sm mb-4 text-center">{success}</p>
        )}

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="bg-gray-800/70 border border-gray-700 rounded-2xl p-8 shadow-xl space-y-6"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* ID */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Exercise ID (unique) *
            </label>
            <input
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="basic / deep / quick"
              className="w-full px-4 py-3 rounded-lg bg-gray-900
                         border border-gray-600 text-white
                         focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
            <p className="text-xs text-gray-400 mt-2">
              This ID is used in URL: <span className="text-cyan-400">/breathing/:id</span>
            </p>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">Title *</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Basic Breathing"
              className="w-full px-4 py-3 rounded-lg bg-gray-900
                         border border-gray-600 text-white
                         focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Description *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Balanced breathing for relaxation."
              rows={3}
              className="w-full px-4 py-3 rounded-lg bg-gray-900
                         border border-gray-600 text-white
                         focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          {/* Duration */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Duration Pattern *
            </label>
            <input
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="4 Seconds - 4 Seconds - 6 Seconds"
              className="w-full px-4 py-3 rounded-lg bg-gray-900
                         border border-gray-600 text-white
                         focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          {/* Difficulty + Icon */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-gray-900
                           border border-gray-600 text-white
                           focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">Icon</label>
              <select
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-gray-900
                           border border-gray-600 text-white
                           focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="wind">Wind</option>
                <option value="leaf">Leaf</option>
                <option value="bolt">Bolt</option>
              </select>
            </div>
          </div>

          {/* Color */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Card Gradient Color
            </label>
            <select
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-900
                         border border-gray-600 text-white
                         focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="from-cyan-400 to-blue-500">Cyan → Blue</option>
              <option value="from-green-400 to-emerald-500">Green → Emerald</option>
              <option value="from-purple-400 to-pink-500">Purple → Pink</option>
              <option value="from-orange-500 to-red-500">Orange → Red</option>
              <option value="from-blue-500 to-cyan-500">Blue → Cyan</option>
            </select>

            <p className="text-xs text-gray-400 mt-2">
              This controls the same color style your cards already use.
            </p>
          </div>

          {/* Submit */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold text-white
                       bg-linear-to-r from-purple-500 to-pink-500
                       shadow-lg hover:shadow-xl transition-all
                       flex items-center justify-center gap-2
                       disabled:opacity-60"
          >
            <FaPlus /> {loading ? "Adding..." : "Add Exercise"}
          </motion.button>
        </motion.form>
      </div>
    </div>
  );
};

export default AddBreathingExercise;
