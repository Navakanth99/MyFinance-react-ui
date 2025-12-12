import React from "react";
import CustomPieChart from "./CustomPieChart";
import { addThousandSeperator } from "../util/util";

const FinanceOverview = ({ totalBalance, totalIncome, totalExpense }) => {
  const COLORS = ["#59168B", "#a0090e", "#016630"];

  const balanceData = [
    { name: "Total Balance", amount: totalBalance },
    { name: "Total Expenses", amount: totalExpense },
    { name: "Total Income", amount: totalIncome },
  ];
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Financial Overview</h5>
      </div>
      {!totalBalance ? (
        "N/A"
      ) : (
        <>
          <CustomPieChart
            data={balanceData}
            label="Totl Balance"
            totalAmount={`₹${addThousandSeperator(totalBalance)}`}
            colors={COLORS}
            showTextAnchor
          />
        </>
      )}
    </div>
  );
};

export default FinanceOverview;
