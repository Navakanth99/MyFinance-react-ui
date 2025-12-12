import {
  ArrowRight,
  Coins,
  LoaderCircle,
  Wallet,
  WalletCards,
} from "lucide-react";
import Dashboard from "../components/Dashboard";
import InfoCard from "../components/InfoCard";
import { useUser } from "../Hooks/useUser";
import { addThousandSeperator } from "../util/util";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosConfig from "../util/axiosConfig";
import { APIT_ENDPOINTS } from "../util/apiEndpoints";
import { toast } from "react-toastify";
import RecentTransactions from "../components/RecentTransactions";
import FinanceOverview from "../components/FinanceOverview";
import Transactions from "../components/Transactions";

const Home = () => {
  useUser();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchDashboardData = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const response = await axiosConfig.get(APIT_ENDPOINTS.DASHBOARD_DATA);
      if (response.status === 200) {
        setDashboardData(response.data);
      }
    } catch (err) {
      console.error("Something went wrong while fetching dashboard data:", err);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    return () => {};
  }, []);

  return (
    <div>
      <Dashboard activeMenu="Dashboard">
        {loading ? (
          <>
            <div className="fixed inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm z-50">
              <LoaderCircle className="animate-spin w-10 h-10 text-blue-600" />
            </div>
          </>
        ) : dashboardData?.totalBalance > 0 ? (
          <div className="my-5 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/**Display the cards */}
              <InfoCard
                icon={<WalletCards />}
                label="Total Balance"
                value={addThousandSeperator(dashboardData?.totalBalance || 0)}
                color="bg-purple-800"
              />
              <InfoCard
                icon={<Wallet />}
                label="Total Income"
                value={addThousandSeperator(dashboardData?.totalIncome || 0)}
                color="bg-green-800"
              />
              <InfoCard
                icon={<Coins />}
                label="Total Expense"
                value={addThousandSeperator(dashboardData?.totalExpense || 0)}
                color="bg-red-800"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {/**Recent transactions */}
              <RecentTransactions
                transactions={dashboardData?.recentTransactions}
                onMore={() => navigate("/expense")}
              />
              {/**finance overview chart */}
              <FinanceOverview
                totalBalance={dashboardData?.totalBalance || 0}
                totalIncome={dashboardData?.totalIncome || 0}
                totalExpense={dashboardData?.totalExpense || 0}
              />

              {/**Expense transactions */}
              <Transactions
                transactions={dashboardData?.recent5Expenses || []}
                onMore={() => navigate("/expense")}
                type="expense"
                title="Recent Expenses"
              />

              {/**Income transactions */}
              <Transactions
                transactions={dashboardData?.recent5Incomes || []}
                onMore={() => navigate("/income")}
                type="income"
                title="Recent Incomes"
              />
            </div>
          </div>
        ) : (
          <div className="bg-white px-3 py-2 sm:p-5 rounded-xl shadow mt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
                  Welcome to MyFinance 🎉
                </h3>

                <div className="mt-2 space-y-1 sm:space-y-2 text-[14px] sm:text-[15px]">
                  <p className="text-purple-700 font-medium flex items-center gap-2">
                    💰 Easily track your income & expenses
                  </p>

                  <p className="text-blue-600 font-medium flex items-center gap-2">
                    📊 Understand your spending patterns
                  </p>

                  <p className="text-green-600 font-medium flex items-center gap-2">
                    🗂️ Organize everything with categories
                  </p>

                  <p className="text-pink-600 font-medium flex items-center gap-2">
                    🚀 Start by adding a few categories to continue
                  </p>
                </div>
              </div>

              <button
                className="
        flex items-center cursor-pointer
    w-auto self-start              
    px-3 py-1.5 text-sm
    sm:px-4 sm:py-2 sm:text-base
    rounded-md bg-gray-200 hover:bg-gray-300
    text-gray-700 font-medium transition
      "
                onClick={() => navigate("/category")}
              >
                GoTo Categories
                <ArrowRight className="ml-1" size={15} />
              </button>
            </div>
          </div>
        )}
      </Dashboard>
    </div>
  );
};

export default Home;
