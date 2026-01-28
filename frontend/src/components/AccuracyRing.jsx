import { motion } from "framer-motion";

const AccuracyRing = ({ accuracy }) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex items-center justify-center">
      <svg width="120" height="120">
        {/* Background ring */}
        <circle
          cx="60"
          cy="60"
          r={radius}
          stroke="#334155"
          strokeWidth="10"
          fill="none"
        />

        {/* Animated ring */}
        <motion.circle
          cx="60"
          cy="60"
          r={radius}
          stroke="#22d3ee"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{
            strokeDashoffset:
              circumference - (accuracy / 100) * circumference,
          }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />

        {/* Text */}
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          className="fill-white font-bold text-lg"
        >
          {accuracy}%
        </text>
      </svg>
    </div>
  );
};

export default AccuracyRing;
