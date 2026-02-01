import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import Navbar from "../components/NavBar";
import { FaWind, FaLeaf, FaBolt, FaStar, FaPlus } from "react-icons/fa";
import DashboardNavBar from "../components/DashboardNavBar";

const iconMap = {
  wind: <FaWind />,
  leaf: <FaLeaf />,
  bolt: <FaBolt />,
};

const Breathing = () => {
  const navigate = useNavigate();

  const [exercises, setExercises] = useState([]);
  const [favorite, setFavorite] = useState(
    localStorage.getItem("favoriteBreathing")
  );
  const [showIntro, setShowIntro] = useState(false);

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // ✅ Read user from localStorage (role based UI)
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  })();

  const isAdmin = user?.role === "ADMIN";

  useEffect(() => {
    if (!localStorage.getItem("breathingIntroSeen")) {
      setShowIntro(true);
      localStorage.setItem("breathingIntroSeen", "true");
    }
  }, []);

  const toggleFavorite = (id) => {
    localStorage.setItem("favoriteBreathing", id);
    setFavorite(id);
  };

  // ✅ fetch function (reusable)
  const fetchExercises = useCallback(async () => {
    try {
      setLoading(true);
      setErrorMsg("");

      const token = localStorage.getItem("token");
      if (!token) {
        setExercises([]);
        setErrorMsg("No token found. Please login again.");
        return;
      }

      const res = await fetch("http://localhost:8080/api/breathing-exercises", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || `Request failed (${res.status})`);
      }

      const data = await res.json();

      // ✅ Normalize fields so description always shows
      const normalized = (Array.isArray(data) ? data : []).map((x) => ({
        ...x,
        description: x.description ?? x.desc ?? "", // supports old field name too
      }));

      setExercises(normalized);
    } catch (e) {
      setExercises([]);
      setErrorMsg(e.message || "Failed to load breathing exercises");
    } finally {
      setLoading(false);
    }
  }, []);

  // ✅ Fetch on mount
  useEffect(() => {
    fetchExercises();
  }, [fetchExercises]);

  // ✅ ADMIN delete
  const deleteExercise = async (id) => {
    if (!isAdmin) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `http://localhost:8080/api/breathing-exercises/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Delete failed");
      }

      // ✅ remove from UI immediately (no refresh needed)
      setExercises((prev) => prev.filter((x) => x.id !== id));
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="fixed top-0 w-full h-16 z-50">
        <DashboardNavBar/>
      </div>

      {/* Intro Modal */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-gray-900 border border-gray-700 rounded-2xl p-8 max-w-md text-center"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
            >
              <h2 className="text-2xl font-bold mb-4">
                Welcome to Breathing Training
              </h2>
              <p className="text-gray-400 mb-6">
                Choose an exercise, follow the rhythm, and stay relaxed.
              </p>
              <button
                onClick={() => setShowIntro(false)}
                className="px-6 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-600 transition"
              >
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      <div className="pt-24 px-6 max-w-6xl mx-auto">
        <h1
          className="text-5xl font-extrabold text-center mb-6
                     bg-clip-text text-transparent
                     bg-linear-to-r from-cyan-400 to-blue-500"
        >
          Breathing Exercises
        </h1>

        {/* ✅ Page description text */}
        <p className="text-center text-gray-400 mb-14 max-w-3xl mx-auto">
          Practice guided breathing patterns to improve control, calm your mind,
          and build stronger vocal support. Pick an exercise below and follow
          the rhythm.
        </p>

        {/* ✅ Admin Add button */}
        {isAdmin && (
          <div className="flex justify-center mb-10">
            <button
              onClick={() => navigate("/admin/breathing/add")}
              className="px-8 py-3 rounded-xl font-semibold text-white
                         bg-linear-to-r from-purple-500 to-pink-500
                         shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
            >
              <FaPlus /> Add New Exercise
            </button>
          </div>
        )}

        {/* Status messages */}
        {loading && (
          <p className="text-center text-gray-400 mb-6">
            Loading exercises...
          </p>
        )}
        {errorMsg && (
          <p className="text-center text-red-400 mb-6">{errorMsg}</p>
        )}

        {/* ✅ No exercises case */}
        {!loading && !errorMsg && exercises.length === 0 && (
          <p className="text-center text-gray-400 mb-6">
            No breathing exercises found in DB.
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {exercises.map((exercise, index) => (
            <motion.div
              key={exercise.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ scale: 1.05 }}
              className="relative cursor-pointer"
            >
              {/* Glow */}
              <div
                className={`absolute inset-0 blur-xl opacity-30
                            bg-linear-to-br ${exercise.color}`}
              />

              {/* Card */}
              <div
                className="relative bg-gray-800/80 border border-gray-700
                           rounded-3xl p-8 h-85
                           flex flex-col text-center"
              >
                {/* Favorite */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(exercise.id);
                  }}
                  className={`absolute top-4 right-4 text-xl
                             ${
                               favorite === exercise.id
                                 ? "text-yellow-400"
                                 : "text-gray-500"
                             }`}
                >
                  <FaStar />
                </button>

                {/* Difficulty */}
                <span
                  className="absolute top-4 left-4 text-xs px-3 py-1 rounded-full
                             bg-gray-700 text-gray-200"
                >
                  {exercise.difficulty}
                </span>

                {/* Icon */}
                <div
                  className={`w-20 h-20 mx-auto rounded-full flex items-center
                              justify-center text-3xl mb-6
                              bg-linear-to-br ${exercise.color}`}
                >
                  {iconMap[exercise.icon] || <FaWind />}
                </div>

                <h2 className="text-2xl font-bold mb-2">{exercise.title}</h2>

                {/* ✅ Description always shows */}
                <p className="text-gray-400 mb-4">
                  {exercise.description || "No description"}
                </p>

                <span className="mt-auto text-sm text-cyan-400 font-semibold">
                  Pattern: {exercise.duration}
                </span>

                {/* USER: Start */}
                {!isAdmin && (
                  <button
                    onClick={() => navigate(`/breathing/${exercise.id}`)}
                    className="mt-4 px-6 py-2 rounded-lg
                               bg-cyan-500 hover:bg-cyan-600 transition"
                  >
                    Start
                  </button>
                )}

                {/* ADMIN: Add button (you wanted this) */}
                {isAdmin && (
                  <button
                    onClick={() => navigate("/admin/breathing/add")}
                    className="mt-4 px-6 py-2 rounded-lg
                               bg-cyan-500 hover:bg-cyan-600 transition flex items-center justify-center gap-2"
                  >
                    <FaPlus /> Add
                  </button>
                )}

                {/* ADMIN: Delete */}
                {isAdmin && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteExercise(exercise.id);
                    }}
                    className="mt-3 px-6 py-2 rounded-lg
                               bg-red-500 hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ✅ optional: manual refresh button for admin (helps after add) */}
        {isAdmin && (
          <div className="flex justify-center mt-10">
            <button
              onClick={fetchExercises}
              className="px-6 py-2 rounded-lg border border-gray-600 text-gray-200
                         hover:bg-gray-800 transition"
            >
              Refresh list
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Breathing;
