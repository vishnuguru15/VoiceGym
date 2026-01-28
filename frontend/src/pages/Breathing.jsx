import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/NavBar";
import { FaWind, FaLeaf, FaBolt, FaStar } from "react-icons/fa";

const breathingExercises = [
  {
    id: "basic",
    title: "Basic Breathing",
    desc: "Balanced breathing for relaxation.",
    duration: "4 Seconds - 4 Seconds - 6 Seconds",
    difficulty: "Beginner",
    icon: <FaWind />,
    color: "from-cyan-400 to-blue-500",
    
  },
  {
    id: "deep",
    title: "Deep Breathing",
    desc: "Slow breathing to calm your nervous system.",
    duration: "6 Seconds - 6 Seconds - 8 Seconds",
    difficulty: "Intermediate",
    icon: <FaLeaf />,
    color: "from-green-400 to-emerald-500",
  },
  {
    id: "quick",
    title: "Quick Breathing",
    desc: "Fast breathing for energy & focus.",
    duration: "2 Seconds - 1 Seconds - 2 Seconds",
    difficulty: "Beginner",
    icon: <FaBolt />,
    color: "from-purple-400 to-pink-500",
  },
];

const Breathing = () => {
  const navigate = useNavigate();
  const [favorite, setFavorite] = useState(
    localStorage.getItem("favoriteBreathing")
  );
  const [showIntro, setShowIntro] = useState(false);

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


  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 text-white">

      <div className="fixed top-0 w-full h-16 z-50">
        <Navbar />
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
        <h1 className="text-5xl font-extrabold text-center mb-16
                       bg-clip-text text-transparent
                       bg-linear-to-r from-cyan-400 to-blue-500">
          Breathing Exercises
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {breathingExercises.map((exercise, index) => (
            <motion.div
              key={exercise.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ scale: 1.05 }}
              className="relative cursor-pointer"
            >
              {/* Glow */}
              <div className={`absolute inset-0 blur-xl opacity-30
                              bg-linear-to-br ${exercise.color}`} />

              {/* Card */}
              <div className="relative bg-gray-800/80 border border-gray-700
                              rounded-3xl p-8 h-85
                              flex flex-col text-center">

                {/* Favorite */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(exercise.id);
                  }}
                  className={`absolute top-4 right-4 text-xl
                             ${favorite === exercise.id ? "text-yellow-400" : "text-gray-500"}`}
                >
                  <FaStar />
                </button>

                {/* Difficulty */}
                <span className="absolute top-4 left-4 text-xs px-3 py-1 rounded-full
                                 bg-gray-700 text-gray-200">
                  {exercise.difficulty}
                </span>

                {/* Icon */}
                <div className={`w-20 h-20 mx-auto rounded-full flex items-center
                                justify-center text-3xl mb-6
                                bg-linear-to-br ${exercise.color}`}>
                  {exercise.icon}
                </div>

                <h2 className="text-2xl font-bold mb-2">{exercise.title}</h2>
                <p className="text-gray-400 mb-4">{exercise.desc}</p>

                <span className="mt-auto text-sm text-cyan-400 font-semibold">
                  Pattern: {exercise.duration}
                </span>

                <button
                  onClick={() => navigate(`/breathing/${exercise.id}`)}
                  className="mt-4 px-6 py-2 rounded-lg
                             bg-cyan-500 hover:bg-cyan-600 transition"
                >
                  Start
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Breathing;
