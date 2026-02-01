import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      // ✅ handle error response
      if (!res.ok) {
        let msg = "Invalid email or password";
        try {
          const ct = res.headers.get("content-type") || "";
          msg = ct.includes("application/json")
            ? (await res.json())?.message || msg
            : (await res.text()) || msg;
        } catch {}
        throw new Error(msg);
      }

      const data = await res.json();

      /**
       * ✅ Support both common backend response shapes:
       * A) { token, email, username, role }
       * B) { token, user: { email, username, role } }
       */
      const token = data.token || data.jwt || data.accessToken;
      const userObj = data.user || data;

      const role = userObj.role;
      const username = userObj.username;
      const userEmail = userObj.email;

      if (!token) throw new Error("Token missing from login response");
      if (!role) throw new Error("Role missing from login response");

      // ✅ Save for guards + API calls
      localStorage.setItem("token", token);
      localStorage.setItem(
        "user",
        JSON.stringify({ email: userEmail, username, role })
      );

      // ✅ ROLE BASED REDIRECT
      if (role === "ADMIN") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-linear-to-br from-gray-800 to-gray-900 
                   border border-gray-700 rounded-2xl shadow-2xl p-8"
      >
        <h2 className="text-3xl font-extrabold text-center text-white mb-2">
          Welcome Back
        </h2>
        <p className="text-center text-gray-400 mb-8">
          Login to continue your VoiceGym training
        </p>

        {error && (
          <p className="text-red-400 text-sm text-center mb-4">{error}</p>
        )}

        <form className="space-y-6" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm text-gray-300 mb-2">Email</label>
            <div className="relative">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-800 
                           border border-gray-600 text-white 
                           focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Password</label>
            <div className="relative">
              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-800 
                           border border-gray-600 text-white 
                           focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-3 rounded-xl font-semibold text-white
                       bg-linear-to-r from-purple-500 to-pink-500
                       shadow-lg hover:shadow-xl transition-all"
          >
            Login
          </motion.button>
        </form>

        <p className="text-center text-gray-400 text-sm mt-6">
          Don’t have an account?{" "}
          <Link to="/register" className="text-purple-400 font-semibold">
            Register
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
