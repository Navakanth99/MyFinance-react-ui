import { ArrowUp, LoaderCircle, Search } from "lucide-react";
import Dashboard from "../components/Dashboard";
import { useUser } from "../Hooks/useUser";
import { useEffect, useState } from "react";
import axiosConfig from "../util/axiosConfig";
import { APIT_ENDPOINTS } from "../util/apiEndpoints";
import { toast } from "react-toastify";
import TransactionInfoCard from "../components/TransactionInfoCard";
import moment from "moment";

const Filter = () => {
  useUser();
  const [type, setType] = useState("income");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [keyword, setKeyword] = useState("");
  const [sortField, setSortField] = useState("date");
  const [sortOrder, setSortOrder] = useState("asc");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const respone = await axiosConfig.post(APIT_ENDPOINTS.APPLY_FILTER, {
        type,
        startDate,
        endDate,
        keyword,
        sortField,
        sortOrder,
      });
      console.log("transactions", respone.data);
      setTransactions(respone.data);
    } catch (err) {
      console.error("Failed to fetch transactions", err);
      toast.error(
        err.message || "Failed to fetch transactions. Please try again"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div>
      {loading ? (
        <div className="fixed inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm z-50">
          <LoaderCircle className="animate-spin w-10 h-10 text-blue-600" />
        </div>
      ) : (
        <Dashboard activeMenu="Filter">
          <div className="my-5 mx-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl sm:text-2xl font-semibold">
                Filter Transactions
              </h2>
            </div>
            <div className="bg-white p-5 rounded-xl shadow p-4 mb-4">
              <div className="flex items-center justify-between mb-4">
                <h5 className="text-lg font-semibold">Select the filters</h5>
              </div>
              <form
                action=""
                className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-4"
              >
                <div>
                  <label
                    className="block text-sm font-medium mb-1"
                    htmlFor="type"
                  >
                    Type
                  </label>
                  <select
                    value={type}
                    id="type"
                    className="w-full border rounded px-3 py-2"
                    onChange={(e) => setType(e.target.value)}
                  >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>
                <div>
                  <label
                    className="block text-sm font-medium mb-1"
                    htmlFor="startdate"
                  >
                    Start Date
                  </label>
                  <input
                    value={startDate}
                    id="startdate"
                    type="date"
                    className="w-full border rounded px-3 py-2"
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-medium mb-1"
                    htmlFor="enddate"
                  >
                    End Date
                  </label>
                  <input
                    value={endDate}
                    id="enddate"
                    type="date"
                    className="w-full border rounded px-3 py-2"
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
                <div>
                  <label
                    htmlFor="sortField"
                    className="block text-sm font-medium mb-1"
                  >
                    Sort Field
                  </label>
                  <select
                    value={sortField}
                    id="sortfield"
                    className="w-full border rounded px-3 py-2"
                    onChange={(e) => setSortField(e.target.value)}
                  >
                    <option value="date">Date</option>
                    <option value="amount">Amount</option>
                    <option value="category">Category</option>
                  </select>
                </div>
                <div>
                  <label
                    className="block text-sm font-medium mb-1"
                    htmlFor="sortorder"
                  >
                    Sort Order
                  </label>
                  <select
                    value={sortOrder}
                    id="sortorder"
                    className="w-full border rounded px-3 py-2"
                    onChange={(e) => setSortOrder(e.target.value)}
                  >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                  </select>
                </div>
                <div className="sm:col-span-1 md:col-span-1 flex items-end">
                  <div className="w-full">
                    <label
                      className="block text-sm font-medium mb-1"
                      htmlFor="keyword"
                    >
                      Search
                    </label>
                    <input
                      value={keyword}
                      type="text"
                      id="keyword"
                      placeholder="Search..."
                      className="w-full border rounded px-3 py-2"
                      onChange={(e) => setKeyword(e.target.value)}
                    />
                  </div>
                  <button
                    onClick={handleSearch}
                    className="ml-2 mb-1 p-2 bg-purple-600 hover:bg-purple-800 text-white rounded flex items-center justify-center cursor-pointer"
                  >
                    <Search size={20} />
                  </button>
                </div>
              </form>
            </div>
            <div className="bg-white p-5 rounded-xl shadow p-4">
              <div className="flex items-center justify-between mb-4">
                <h5 className="text-lg font-semibold">Transactions</h5>
              </div>
              {transactions.length === 0 && !loading ? (
                <p className="text-gray-500">
                  Select the filters and click apply to filter the transactions
                </p>
              ) : (
                ""
              )}
              {loading ? (
                <p className="text-gray-500">Loading Transactions</p>
              ) : (
                ""
              )}
              {transactions.map((transaction) => (
                <TransactionInfoCard
                  key={transaction.id}
                  title={transaction.name}
                  icon={transaction.icon}
                  date={moment(transaction.date).format("Do MMM YYYY")}
                  amount={transaction.amount}
                  type={type}
                  hideDeleteBtn
                />
              ))}
            </div>
          </div>
          {isVisible && (
            <button
              onClick={scrollToTop}
              className="
            fixed bottom-5 right-5 
            bg-purple-600 text-white
            p-3 rounded-full shadow-lg
            hover:bg-purple-800 transition
            flex items-center justify-center
            z-50 cursor-pointer
          "
            >
              <ArrowUp size={20} />
            </button>
          )}
        </Dashboard>
      )}
    </div>
  );
};
export default Filter;
