import { Plus } from "lucide-react";
import React, { useEffect, useState } from "react";
import { prepareExpenseLineChartData } from "../util/util";
import CustomLineChart from "./CustomLineChart";

const ExpenseOverview = ({ transactions, onAddExpense }) => {
  const [chartData, setChartData] = useState([]);
  useEffect(() => {
    const result = prepareExpenseLineChartData(transactions);
    setChartData(result);
  }, [transactions]);

  return (
    <>
      <div className="bg-white p-3 sm:p-5 rounded-xl shadow">
        <div className="flex items-center justify-between">
          <div>
            <h5 className="text-base sm:text-lg">Expense Overview</h5>
            <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">
              Track your expenses over time and analyze your expense trends
            </p>
          </div>
          <button
            className="flex items-center gap-1 
        bg-green-100 text-green-600 
        px-2 py-1 text-xs
        sm:px-3 sm:py-2 sm:text-base
        rounded-md hover:bg-green-200 transition"
            onClick={onAddExpense}
          >
            <Plus size={15} className="sm:size-4" /> Add Expense
          </button>
        </div>
        {chartData.length === 0 ? (
          <></>
        ) : (
          <div className="mt-6 sm:mt-10">
            <CustomLineChart data={chartData} />
          </div>
        )}
      </div>
    </>
  );
};

export default ExpenseOverview;
