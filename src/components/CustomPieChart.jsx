import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

const CustomPieChart = ({ data, colors, label, totalAmount }) => {
  return (
    <div
      className="
    relative mx-auto
    w-[80vw] h-[80vw] max-w-[330px] max-h-[330px]    
    sm:w-[380px] sm:h-[380px]                        
  "
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius="60%"
            outerRadius="80%"
            paddingAngle={3}
            dataKey="amount"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
              />
            ))}
          </Pie>

          <Legend
            layout="horizontal"
            verticalAlign="bottom"
            align="center"
            iconType="circle"
            formatter={(value) => (
              <span className="text-sm text-gray-700">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* PERFECT CENTER TEXT */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <p className="text-gray-500 text-xs sm:text-sm">{label}</p>
        <p className="text-xl sm:text-2xl font-semibold">{totalAmount}</p>
      </div>
    </div>
  );
};

export default CustomPieChart;
