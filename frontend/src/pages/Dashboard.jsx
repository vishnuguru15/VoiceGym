import React, { useEffect, useState } from "react";
import DashboardNavBar from "../components/DashboardNavBar";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import AccuracyHistory from "../components/AccuracyHistory";
import BreathingHistory from "../components/BreathingHistory";
import BreathingHeatmap from "../components/BreathingHeatmap";

import {
  FaMicrophone,
  FaWind,
  FaGamepad,
  FaChartLine,
} from "react-icons/fa";

const Dashboard = () => {
  const [accuracyData, setAccuracyData] = useState([]);
  const [latestAccuracy, setLatestAccuracy] = useState("--");
  const [breathingData, setBreathingData] = useState([]);

  const [breathStats, setBreathStats] = useState({
    totalSessions: 0,
    avgDuration: "--",
    bestStreak: 0,
  });

  // ✅ Username from DB (stored in localStorage after login)
  const [username, setUsername] = useState("");

  useEffect(() => {
    try {
      const savedUser = JSON.parse(localStorage.getItem("user") || "null");
      setUsername(savedUser?.username || "");
    } catch (e) {
      setUsername("");
    }
  }, []);

  /* ---------------- SPEECH ACCURACY ---------------- */
  useEffect(() => {
    try {
      const history = JSON.parse(localStorage.getItem("speechAccuracy") || "[]");

      if (Array.isArray(history) && history.length > 0) {
        setAccuracyData(
          history.map((item, index) => ({
            attempt: index + 1,
            accuracy: item.accuracy,
          }))
        );

        setLatestAccuracy(history[history.length - 1].accuracy + "%");
      }
    } catch (err) {
      console.error("Speech accuracy load failed", err);
    }
  }, []);

  /* ---------------- BREATHING DATA ---------------- */
  useEffect(() => {
    const history = JSON.parse(localStorage.getItem("breathingHistory") || "[]");

    if (history.length === 0) return;

    // Chart data
    setBreathingData(
      history.map((item, index) => ({
        session: index + 1,
        duration: item.durationSeconds,
      }))
    );

    // Total sessions
    const totalSessions = history.length;

    // Average duration
    const totalTime = history.reduce((sum, s) => sum + s.durationSeconds, 0);
    const avgDuration = Math.round(totalTime / totalSessions);

    // Best streak (by day)
    const days = [
      ...new Set(history.map((s) => new Date(s.timestamp).toDateString())),
    ].sort((a, b) => new Date(a) - new Date(b));

    let streak = 1;
    let bestStreak = 1;

    for (let i = 1; i < days.length; i++) {
      const diff =
        (new Date(days[i]) - new Date(days[i - 1])) / (1000 * 60 * 60 * 24);

      if (diff === 1) {
        streak++;
        bestStreak = Math.max(bestStreak, streak);
      } else {
        streak = 1;
      }
    }

    setBreathStats({
      totalSessions,
      avgDuration: `${avgDuration}s`,
      bestStreak,
    });
  }, []);

  /* ---------------- DASHBOARD STATS ---------------- */
  const stats = [
    {
      title: "Speech Clarity",
      value: latestAccuracy,
      icon: <FaMicrophone />,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Breath Sessions",
      value: breathStats.totalSessions,
      icon: <FaWind />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Avg Breath Time",
      value: breathStats.avgDuration,
      icon: <FaChartLine />,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Best Streak",
      value: `${breathStats.bestStreak} days`,
      icon: <FaWind />,
      color: "from-orange-500 to-red-500",
    },
  ];

  const modules = [
    {
      title: "Speech Exercises",
      icon: <FaMicrophone />,
      link: "/speech",
    },
    {
      title: "Breathing Control",
      icon: <FaWind />,
      link: "/breathing",
    },
    {
      title: "Voice Games",
      icon: <FaGamepad />,
      link: "/games",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <DashboardNavBar/>

      <div className="pt-24 max-w-7xl mx-auto px-6">
        {/* Welcome */}
        <h1 className="text-4xl font-extrabold mb-2">
          Welcome back {username ? `${username} 👋` : "👋"}
        </h1>
        <p className="text-gray-400 mb-10">
          Your AI trainer is ready for today's session
        </p>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-14">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className={`rounded-2xl p-6 bg-linear-to-r ${stat.color} shadow-xl`}
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div className="text-lg font-semibold">{stat.title}</div>
              <div className="text-3xl font-bold mt-2">{stat.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Modules */}
        <h2 className="text-3xl font-bold mb-6">Training Modules</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {modules.map((module, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-800 border border-gray-700 rounded-2xl p-8 
                         flex flex-col items-center justify-center text-center
                         shadow-lg hover:border-purple-500 transition-all"
            >
              <div className="text-5xl text-purple-400 mb-4">{module.icon}</div>
              <h3 className="text-xl font-bold mb-4">{module.title}</h3>
              <Link
                to={module.link}
                className="mt-auto px-6 py-2 rounded-lg 
                           bg-linear-to-r from-purple-500 to-pink-500 
                           hover:shadow-xl transition"
              >
                Start
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Speech Accuracy */}
        {accuracyData.length > 0 && (
          <>
            <h2 className="text-3xl font-bold mt-16 mb-6">
              Speech Accuracy Progress
            </h2>
            <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-xl">
              <AccuracyHistory data={accuracyData} />
            </div>
          </>
        )}

        {/* Breathing Progress */}
        {breathingData.length > 0 && (
          <>
            <h2 className="text-3xl font-bold mt-16 mb-6">
              Breathing Progress
            </h2>
            <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-xl">
              <BreathingHistory data={breathingData} />
            </div>
          </>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-xl"
        >
          <BreathingHeatmap />
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
