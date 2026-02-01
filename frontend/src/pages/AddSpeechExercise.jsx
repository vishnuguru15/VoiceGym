import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import { FaArrowLeft, FaPlus } from "react-icons/fa";

const AddSpeechExercise = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [text, setText] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  })();

  const isAdmin = user?.role === "ADMIN";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const token = localStorage.getItem("token");
      if (!token) {
        setError("No token found. Please login again.");
        return;
      }

      if (!isAdmin) {
        setError("Access denied. Admin only.");
        return;
      }

      if (!title.trim() || !description.trim() || !text.trim()) {
        setError("Please fill all required fields.");
        return;
      }

      const payload = {
        title: title.trim(),
        description: description.trim(),
        text: text.trim(),
      };

      const res = await fetch("http://localhost:8080/api/speech-exercises", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Failed to add speech exercise");
      }

      setSuccess("✅ Speech exercise added successfully!");
      setTimeout(() => navigate("/speech"), 900);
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
          Add Speech Exercise
        </motion.h1>

        <p className="text-gray-400 mb-10">
          Admin panel — add new speech training content.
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
          {/* Title */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Title *
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Pronunciation Drill"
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
              placeholder="Repeat the given sentence clearly and steadily."
              rows={3}
              className="w-full px-4 py-3 rounded-lg bg-gray-900
                         border border-gray-600 text-white
                         focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          {/* Expected Text */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Expected Text *
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="The quick brown fox jumps over the lazy dog."
              rows={4}
              className="w-full px-4 py-3 rounded-lg bg-gray-900
                         border border-gray-600 text-white
                         focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
            <p className="text-xs text-gray-400 mt-2">
              This is the sentence users must speak for accuracy.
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

export default AddSpeechExercise;
