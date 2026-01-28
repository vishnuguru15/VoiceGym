import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import SpeechCard from "../components/SpeechCard.jsx";

const exercises = [
  {
    title: "Pronunciation Drill",
    desc: "Repeat the given sentence clearly and steadily.",
    text: "The quick brown fox jumps over the lazy dog.",
  },
  {
    title: "Articulation Practice",
    desc: "Focus on mouth movement and clarity.",
    text: "She sells seashells by the seashore.",
  },
  {
    title: "Fluency Builder",
    desc: "Read smoothly without pauses.",
    text: "Artificial intelligence is transforming communication.",
  },
];

const SpeechExercise = () => {
  const navigate = useNavigate();
  const [activeCard, setActiveCard] = useState(null);

  return (
    <div className="h-screen bg-base-300 overflow-hidden">
      {/* NAVBAR */}
      <div className="fixed top-0 w-full h-16 z-50">
        <Navbar />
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

          <div className="mx-auto mb-3 h-1 w-24 rounded-full
                          bg-gradient-to-r from-purple-400 via-pink-500 to-red-400" />

          <p
            className="text-base md:text-lg max-w-2xl mx-auto
                       bg-clip-text text-transparent
                       bg-gradient-to-r from-yellow-400 via-blue-400 to-cyan-400"
          >
            Practice pronunciation, articulation, and fluency using guided AI
            speech exercises designed to improve clarity and confidence.
          </p>
        </motion.div>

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
              {exercises.map((ex, index) => (
                <SpeechCard
                  key={index}
                  exercise={ex}
                  onExpand={() => setActiveCard(ex)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpeechExercise;
