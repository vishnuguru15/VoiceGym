import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/NavBar";
import { FaWind, FaArrowLeft } from "react-icons/fa";

const breathingData = {
  basic: [
    { label: "Inhale", time: 4 },
    { label: "Hold", time: 4 },
    { label: "Exhale", time: 6 },
  ],
  deep: [
    { label: "Inhale", time: 6 },
    { label: "Hold", time: 6 },
    { label: "Exhale", time: 8 },
  ],
  quick: [
    { label: "Inhale", time: 2 },
    { label: "Hold", time: 1 },
    { label: "Exhale", time: 2 },
  ],
};

// 🔊 Voice guidance
const speak = (text) => {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 0.9;
  utter.pitch = 1;
  speechSynthesis.speak(utter);
};

const BreathingPlayer = () => {
  const { type } = useParams();
  const navigate = useNavigate();

  const phases = breathingData[type] || breathingData.basic;

  const [phaseIndex, setPhaseIndex] = useState(0);
  const [count, setCount] = useState(phases[0].time);
  const [isPaused, setIsPaused] = useState(false);
  const [cycles, setCycles] = useState(0);

  // ⏱ session tracking
  const sessionStartRef = useRef(Date.now());

  const phase = phases[phaseIndex];

  // 🔁 Timer logic
  useEffect(() => {
    if (isPaused) return;

    if (count === 0) {
      if (phase.label === "Exhale") {
        setCycles((c) => c + 1);
      }

      const next = (phaseIndex + 1) % phases.length;
      setPhaseIndex(next);
      setCount(phases[next].time);
      return;
    }

    const timer = setTimeout(() => {
      setCount((c) => c - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [count, phaseIndex, phases, isPaused, phase.label]);

  // 🔊 Speak phase name
  useEffect(() => {
    speak(phase.label);
  }, [phase.label]);

  // 💾 Save session on exit
  useEffect(() => {
    return () => {
      const durationSeconds = Math.floor(
        (Date.now() - sessionStartRef.current) / 1000
      );

      const sessionData = {
        type,
        cycles,
        durationSeconds,
        timestamp: new Date().toISOString(),
      };

      const history = JSON.parse(
        localStorage.getItem("breathingHistory") || "[]"
      );

      history.push(sessionData);
      localStorage.setItem("breathingHistory", JSON.stringify(history));
    };
  }, [cycles, type]);

  // 🔵 Animation scale
  const scale =
    phase.label === "Inhale"
      ? 1.15
      : phase.label === "Hold"
      ? 1.05
      : 0.85;

  return (
    <div className="h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      <div className="fixed top-0 w-full h-16 z-50">
        <Navbar />
      </div>

      <motion.button
        onClick={() => navigate(-1)}
        className="absolute top-20 left-6 flex items-center gap-2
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

      <div className="pt-16 h-[calc(100vh-64px)] flex flex-col items-center justify-center mt-4">
        <motion.h1
          className="text-4xl font-extrabold mb-2
                     bg-clip-text text-transparent
                     bg-linear-to-r from-cyan-400 to-blue-500"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {type?.toUpperCase()} BREATHING
        </motion.h1>

        <p className="text-gray-400 mb-6 text-sm">
          Follow the rhythm and relax your breath
        </p>

        <div className="flex gap-3 mb-6">
          {phases.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === phaseIndex
                  ? "w-20 bg-cyan-400"
                  : "w-12 bg-gray-600"
              }`}
            />
          ))}
        </div>

        <motion.div
          className="w-64 h-64 rounded-full flex items-center justify-center
                     bg-linear-to-br from-cyan-400 to-blue-500 shadow-2xl"
          animate={{ scale }}
          transition={{ duration: phase.time, ease: "easeInOut" }}
        >
          <FaWind className="text-6xl opacity-90" />
        </motion.div>

        <motion.div
          key={phase.label}
          className="mt-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2 className="text-3xl font-bold">{phase.label}</h2>
          <p className="text-xl text-gray-300">{count}s</p>
        </motion.div>

        <button
          onClick={() => setIsPaused(!isPaused)}
          className="mt-6 px-8 py-3 rounded-xl
                     bg-purple-600 hover:bg-purple-700
                     transition font-semibold shadow-lg"
        >
          {isPaused ? "Resume" : "Pause"}
        </button>

        <div className="mt-4 text-sm text-gray-400">
          Cycles Completed:{" "}
          <span className="text-cyan-400">{cycles}</span>
        </div>
      </div>
    </div>
  );
};

export default BreathingPlayer;
