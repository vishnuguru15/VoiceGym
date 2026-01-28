import { motion } from "framer-motion";

const getHeatmapData = () => {
  const history = JSON.parse(
    localStorage.getItem("breathingHistory") || "[]"
  );

  const map = {};

  history.forEach((s) => {
    const day = new Date(s.timestamp).toDateString();
    map[day] = (map[day] || 0) + 1;
  });

  // last 28 days
  const days = [];
  for (let i = 27; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toDateString();
    days.push({
      date: key,
      count: map[key] || 0,
    });
  }

  return days;
};

const getColor = (count) => {
  if (count === 0) return "bg-gray-800";
  if (count === 1) return "bg-blue-600";
  if (count === 2) return "bg-blue-500";
  return "bg-blue-400";
};

const BreathingHeatmap = () => {
  const data = getHeatmapData();

  return (
    <div>
      <h3 className="text-xl font-bold mb-4">
        Breathing Streak Heatmap
      </h3>

      <div className="grid grid-cols-7 gap-2">
        {data.map((day, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.15 }}
            title={`${day.date} • ${day.count} sessions`}
            className={`w-8 h-8 rounded-md ${getColor(
              day.count
            )}`}
          />
        ))}
      </div>

      <div className="flex gap-4 mt-4 text-sm text-gray-400">
        <span>No session</span>
        <span className="text-blue-600">Low</span>
        <span className="text-blue-400">High</span>
      </div>
    </div>
  );
};

export default BreathingHeatmap;
