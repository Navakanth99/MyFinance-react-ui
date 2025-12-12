import React, { useState } from "react";
import TransactionInfoCard from "./TransactionInfoCard";
import { Download, LoaderCircle, Mail } from "lucide-react";
import moment from "moment";

const ExpenseList = ({ transactions, onDelete, onDownload, onEmail }) => {
  const [loading, setLoading] = useState(false);
  const [loadingEmail, setLoadingEmail] = useState(false);

  const handleEmail = async () => {
    setLoadingEmail(true);
    try {
      await onEmail();
    } finally {
      setLoadingEmail(false);
    }
  };
  const handleDownload = async () => {
    setLoading(true);
    try {
      await onDownload();
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex flex-row items-center justify-between gap-3">
        <h5 className="text-base sm:text-lg font-semibold text-gray-800 whitespace-normal sm:whitespace-nowrap leading-tight">
          Expense Sources
        </h5>

        {/* Buttons */}
        {transactions && transactions.length > 0 ? (
          <div className="flex items-center gap-2 shrink-0">
            <button
              disabled={loading}
              onClick={handleEmail}
              className="flex items-center gap-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 
          text-white rounded-md text-sm whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loadingEmail ? (
                <>
                  <LoaderCircle className="w-4 h-4 animate-spin" />
                  Emailing...
                </>
              ) : (
                <>
                  <Mail size={14} />
                  Email
                </>
              )}
            </button>

            <button
              disabled={loading}
              onClick={handleDownload}
              className="flex items-center gap-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 
          text-white rounded-md text-sm whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <LoaderCircle className="w-4 h-4 animate-spin" />
                  Downlo...
                </>
              ) : (
                <>
                  <Download size={14} />
                  Download
                </>
              )}
            </button>
          </div>
        ) : (
          <></>
        )}
      </div>

      {/* Expense Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
        {transactions?.map((expense) => (
          <TransactionInfoCard
            key={expense.id}
            title={expense.name}
            icon={expense.icon}
            date={moment(expense.date).format("Do MMM YYYY")}
            amount={expense.amount}
            type="expense"
            onDelete={() => onDelete(expense.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;
