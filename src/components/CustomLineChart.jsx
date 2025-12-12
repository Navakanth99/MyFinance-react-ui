import {
  LineChart,
  AreaChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
} from "recharts";
const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || payload.length === 0) return null;

  const data = payload[0].payload;

  return (
    <div className="bg-white shadow-lg rounded-lg p-3 border text-sm">
      <p className="font-semibold">{data.month}</p>
      <p className="text-purple-600 font-bold">
        Total: ₹{data.totalAmount.toLocaleString()}
      </p>

      <p className="mt-1 font-medium">Details:</p>
      {data.items.map((item, i) => (
        <p key={i} className="text-gray-700">
          {item.name}: ₹{item.amount.toLocaleString()}
        </p>
      ))}
    </div>
  );
};
const CustomLineChart = ({ data }) => {
  return (
    <div className="w-full h-[350px] min-h-[350px] min-w-0 overflow-hidden">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 20, right: 20, left: 30, bottom: 20 }}
        >
          <defs>
            <linearGradient id="incomeShade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.35} />
              <stop offset="60%" stopColor="#8b5cf6" stopOpacity={0.15} />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />

          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12 }}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12 }}
            tickFormatter={(v) => v.toLocaleString()}
          />

          <Tooltip content={<CustomTooltip />} />

          {/* Shaded Area */}
          <Area
            type="monotone"
            dataKey="totalAmount"
            stroke="#8b5cf6"
            strokeWidth={3}
            fill="url(#incomeShade)"
            fillOpacity={1}
            dot={{ r: 4, fill: "#8b5cf6", strokeWidth: 2, stroke: "#fff" }}
            activeDot={{ r: 6, fill: "#8b5cf6" }}
          />

          {/* Line */}
          <Line
            type="monotone"
            dataKey="totalAmount"
            stroke="#8b5cf6"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomLineChart;
