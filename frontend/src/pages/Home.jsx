import React from "react";
import Navbar from "../components/NavBar";
import Card from "../components/Card";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaMicrophone, FaWind, FaFire,FaGamepad } from "react-icons/fa";




const Home = () => {
  
  const cards = [
    {
      icon: <FaMicrophone className="text-5xl text-purple-400" />,
      title: "Speech Exercises",
      description: "AI-guided articulation, pronunciation, and clarity workouts."
    },
    {
      icon: <FaWind className="text-5xl text-purple-400"/>,
      title: "Breathing Control",
      description: "Guided breathing exercises with real-time feedback."
    },
    {
      icon: <FaGamepad className="text-5xl text-purple-400"/> ,
      title: "Voice Games",
      description: "Interactive pronunciation-based games."
    }
  ];

  
  const stats = [
  { title: "Speech Clarity", value: "78%", desc: "↑ Improved this week", icon: <FaMicrophone /> },
  { title: "Breath Duration", value: "14s", desc: "Stable control", icon: <FaWind /> },
  { title: "Training Streak", value: "5 days", desc: "Keep going", icon: <FaFire /> },
];

  return (
    <div className="min-h-screen bg-base-300 flex flex-col">

      
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Navbar />
      </motion.div>


      
<motion.section
  className="hero py-24 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1 }}
>
  <motion.div
    className="hero-content text-center w-full"
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 0.2 }}
  >
    <div className="max-w-4xl mx-auto">

    
      <h1 className="text-6xl md:text-7xl font-extrabold mb-4 text-white relative">
        <span className="bg-clip-text text-transparent bg-linear-to-r from-purple-400 via-pink-500 to-red-400">
          Voice
        </span>
        <span className="ml-2 bg-clip-text text-transparent bg-linear-to-r from-blue-400 via-cyan-400 to-purple-400">
          Gym
        </span>
        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-24 h-1 bg-linear-to-r from-purple-400 via-pink-500 to-red-400 rounded-full animate-pulse"></span>
      </h1>

    
      <p className="mt-8 text-2xl md:text-3xl font-semibold text-slate-300 mb-6">
        Train your speech and breathing like a pro, powered by AI
      </p>

      
      <p className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent
                    bg-linear-to-r from-purple-400 via-pink-500 to-red-400
                    mb-8 animate-pulse">
        Viva la Vida
      </p>

    
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <Link
          to="/login"
          className="btn-lg inline-flex items-center justify-center 
                     bg-linear-to-r from-blue-500 to-purple-600 
                     text-white font-semibold 
                     px-8 py-4 rounded-xl 
                     shadow-lg hover:shadow-2xl 
                     transform transition-all duration-300 
                     hover:scale-105 hover:-translate-y-1
                     border-2 border-transparent hover:border-white"
        >
          Start Training
        </Link>
      </motion.div>
    </div>
  </motion.div>
</motion.section>


      
      <motion.section
        className="py-20 px-6 max-w-7xl mx-auto"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.2
            }
          }
        }}
      >
        <h2 className="text-3xl font-bold text-center mb-12 text-white">
          Training Modules
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.03 }}
            >
              <Card {...card} />
            </motion.div>
          ))}
        </div>
      </motion.section>

  
      
<motion.section
  className="py-20 bg-gray-900"
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.5 }}
>
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-3xl font-bold mb-12 text-center text-white">
      Track Your Progress
    </h2>

    <div className="grid md:grid-cols-3 gap-8">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
        >
          
          <div className="stat relative bg-linear-to-r from-purple-500 via-pink-500 to-red-500 
                          text-white shadow-2xl rounded-2xl p-8 flex flex-col items-center 
                          justify-center transition-all duration-300 hover:shadow-4xl hover:scale-105">
            


        
            <div className="text-5xl mb-4">
  {stat.icon}
</div>

            <div className="stat-title text-lg font-semibold">{stat.title}</div>
            <div className="stat-value text-4xl font-bold mt-2">{stat.value}</div>
            <div className="stat-desc text-sm mt-2 text-gray-200">{stat.desc}</div>

            
            <div className="absolute bottom-0 left-0 w-full h-1 bg-linear-to-r from-yellow-300 via-pink-500 to-purple-400 rounded-b-xl animate-pulse"></div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</motion.section>

    
    
    </div>
  );
};

export default Home;
