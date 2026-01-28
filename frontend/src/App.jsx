import React from 'react'
import { BrowserRouter as Router, Routes,Route } from 'react-router-dom';
import Home from "./pages/Home.jsx"
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import SpeechExercise from './pages/SpeechExercise.jsx';
import Breathing from './pages/Breathing.jsx';
import BreathingPlayer from './pages/BreathingPlayer.jsx';

const App = () => {
  return (
    <Router>
      <Routes>
       <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/speech" element={<SpeechExercise />} />
        <Route path="/breathing" element={<Breathing/>}/>
        <Route path="/breathing/:type" element={<BreathingPlayer />} />
      </Routes>
    </Router>
      
    
  )
}

export default App
