import { motion } from "framer-motion";

const BreathingHistory = ({ data }) => {
  const max = Math.max(...data.map(d => d.duration));

  return (
    <div className="w-full">
      <div className="flex items-end gap-4 h-40">
        {data.map((item, index) => (
          <motion.div
            key={index}
            initial={{ height: 0 }}
            animate={{ height: `${(item.duration / max) * 100}%` }}
            transition={{ duration: 0.6 }}
            className="flex-1 rounded-lg bg-linear-to-t
                       from-cyan-500 to-blue-500
                       flex items-end justify-center"
          >
            <span className="text-xs text-white mb-1">
              {item.duration}s
            </span>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-between mt-3 text-xs text-gray-400">
        {data.map((_, i) => (
          <span key={i}>#{i + 1}</span>
        ))}
      </div>
    </div>
  );
};

export default BreathingHistory;
