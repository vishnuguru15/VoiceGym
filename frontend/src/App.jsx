import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard";

import SpeechExercise from "./pages/SpeechExercise.jsx";
import Breathing from "./pages/Breathing.jsx";
import BreathingPlayer from "./pages/BreathingPlayer.jsx";

import AddBreathingExercise from "./pages/AddBreathingExercise";
import AddSpeechExercise from "./pages/AddSpeechExercise";

import UserRoute from "./components/UserRoute";
import AdminRoute from "./components/AdminRoute";
import PrivateRoute from "./components/PrivateRoute";
import AutoLogout from "./components/AutoLogout";

const App = () => {
  return (
    <>
      <AutoLogout />

      <Routes>
        {/* ✅ Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ✅ User only */}
        <Route
          path="/dashboard"
          element={
            <UserRoute>
              <Dashboard />
            </UserRoute>
          }
        />

        {/* ✅ Admin only */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        {/* ✅ Any logged-in user */}
        <Route
          path="/speech"
          element={
            <PrivateRoute>
              <SpeechExercise />
            </PrivateRoute>
          }
        />

        <Route
          path="/breathing"
          element={
            <PrivateRoute>
              <Breathing />
            </PrivateRoute>
          }
        />

        <Route
          path="/breathing/:type"
          element={
            <PrivateRoute>
              <BreathingPlayer />
            </PrivateRoute>
          }
        />

        {/* ✅ Admin pages */}
        <Route
          path="/admin/breathing/add"
          element={
            <AdminRoute>
              <AddBreathingExercise />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/speech/add"
          element={
            <AdminRoute>
              <AddSpeechExercise />
            </AdminRoute>
          }
        />
      </Routes>
    </>
  );
};

export default App;
