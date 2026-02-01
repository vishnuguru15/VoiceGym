import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaArrowLeft, FaPlus, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import SpeechCard from "../components/SpeechCard.jsx";
import DashboardNavBar from "../components/DashboardNavBar.jsx";

const SpeechExercise = () => {
  const navigate = useNavigate();

  const [exercises, setExercises] = useState([]);
  const [activeCard, setActiveCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // ✅ Read user role
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  })();

  const isAdmin = user?.role === "ADMIN";

  const loadExercises = async () => {
    try {
      setLoading(true);
      setErrorMsg("");

      const token = localStorage.getItem("token");
      if (!token) {
        setErrorMsg("No token found. Please login again.");
        setExercises([]);
        return;
      }

      const res = await fetch("http://localhost:8080/api/speech-exercises", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || `Request failed (${res.status})`);
      }

      const data = await res.json();

      // ✅ map backend -> SpeechCard shape
      const mapped = (Array.isArray(data) ? data : []).map((x) => ({
        id: x.id,
        title: x.title,
        desc: x.description,
        text: x.text,
      }));

      setExercises(mapped);
    } catch (e) {
      setErrorMsg(e.message || "Failed to load speech exercises");
      setExercises([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExercises();
  }, []);

  // ✅ ADMIN delete
  const deleteExercise = async (id) => {
    if (!isAdmin) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `http://localhost:8080/api/speech-exercises/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Delete failed");
      }

      // ✅ update UI instantly
      setExercises((prev) => prev.filter((x) => x.id !== id));
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div className="min-h-screen bg-base-300 overflow-y-auto">

      {/* NAVBAR */}
      <div className="fixed top-0 w-full h-16 z-50">
        <DashboardNavBar/>
      </div>

      {/* BACK BUTTON */}
      <motion.button
        onClick={() => navigate("/")}
        className="fixed top-20 left-6 z-40 flex items-center gap-2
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

      {/* MAIN CONTENT */}
      <div className="pt-20 h-full flex flex-col">
        {/* HEADER */}
        <motion.div
          className="text-center px-6 py-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1
            className="text-4xl md:text-5xl font-extrabold mb-3
                       bg-clip-text text-transparent
                       bg-gradient-to-r from-purple-400 via-pink-500 to-red-400
                       drop-shadow-[0_0_20px_rgba(236,72,153,0.4)]"
          >
            Speech Training
          </h1>

          <div
            className="mx-auto mb-3 h-1 w-24 rounded-full
                       bg-gradient-to-r from-purple-400 via-pink-500 to-red-400"
          />

          <p
            className="text-base md:text-lg max-w-2xl mx-auto
                       bg-clip-text text-transparent
                       bg-gradient-to-r from-yellow-400 via-blue-400 to-cyan-400"
          >
            Practice pronunciation, articulation, and fluency using guided AI
            speech exercises designed to improve clarity and confidence.
          </p>

          {/* ✅ ADMIN add button (no base UI change) */}
          {isAdmin && (
            <div className="mt-6 flex justify-center">
              <button
                onClick={() => navigate("/admin/speech/add")}
                className="px-8 py-3 rounded-xl font-semibold text-white
                           bg-linear-to-r from-purple-500 to-pink-500
                           shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
              >
                <FaPlus /> Add New Speech Exercise
              </button>
            </div>
          )}
        </motion.div>

        {/* status text */}
        {loading && (
          <p className="text-center text-gray-400 mt-2">Loading exercises...</p>
        )}
        {errorMsg && (
          <p className="text-center text-red-400 mt-2">{errorMsg}</p>
        )}
        {!loading && !errorMsg && exercises.length === 0 && (
          <p className="text-center text-gray-400 mt-2">
            No exercises found in DB.
          </p>
        )}

        {/* CARDS */}
        <div className="flex-1 px-6 pb-6 max-w-6xl mx-auto">
          {activeCard ? (
            <SpeechCard
              exercise={activeCard}
              expanded
              onBack={() => setActiveCard(null)}
            />
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {exercises.map((ex) => (
                <div key={ex.id} className="relative">
                  {/* ✅ admin delete button on top-right of card */}
                  {isAdmin && (
                    <button
                      onClick={() => deleteExercise(ex.id)}
                      className="absolute top-3 right-3 z-20
                                 px-3 py-2 rounded-lg
                                 bg-red-500 hover:bg-red-600
                                 text-white text-sm font-semibold
                                 shadow-lg flex items-center gap-2"
                    >
                      <FaTrash /> Delete
                    </button>
                  )}

                  <SpeechCard
                    exercise={ex}
                    onExpand={() => setActiveCard(ex)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* optional refresh button for admin */}
        {isAdmin && !activeCard && (
          <div className="pb-6 flex justify-center">
            <button
              onClick={loadExercises}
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

export default SpeechExercise;
