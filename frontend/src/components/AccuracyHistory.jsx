import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const AccuracyHistory = ({ data }) => {
  return (
    <div className="bg-gray-800 p-5 rounded-xl border border-gray-700">
      <h3 className="text-white font-semibold mb-4">
        Accuracy Progress
      </h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="attempt" stroke="#94a3b8" />
          <YAxis domain={[0, 100]} stroke="#94a3b8" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="accuracy"
            stroke="#22d3ee"
            strokeWidth={3}
            dot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AccuracyHistory;
