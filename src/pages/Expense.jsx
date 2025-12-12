import { useEffect, useState } from "react";
import Dashboard from "../components/Dashboard";
import ExpenseOverview from "../components/ExpenseOverview";
import { useUser } from "../Hooks/useUser";
import ExpenseList from "../components/ExpenseList";
import axiosConfig from "../util/axiosConfig";
import { APIT_ENDPOINTS } from "../util/apiEndpoints";
import { toast } from "react-toastify";
import { ArrowRight, LoaderCircle, Plus } from "lucide-react";
import Model from "../components/Model";
import AddExpenseForm from "../components/AddExpenseForm";
import DeleteAlert from "../components/DeleteAlert";
import { useNavigate } from "react-router-dom";

const Expense = () => {
  useUser();
  const [expenseData, setExpenseData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openAddExpenseModel, setOpenAddExpenseModel] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  });
  const navigate = useNavigate();
  //Fetch expense details from the API
  const fetchExpenseDetails = async () => {
    if (loading) return;

    setLoading(true);

    try {
      const response = await axiosConfig.get(APIT_ENDPOINTS.GET_ALL_EXPENSES);
      if (response.status == 200) {
        setExpenseData(response.data);
      }
    } catch (err) {
      console.error("Failed to fetch incomes", err);
      toast.error(err.response?.data?.message || "Failed to fetch incomes");
    } finally {
      setLoading(false);
    }
  };

  //fetch categories income

  const fetchExpenseCategories = async () => {
    try {
      const response = await axiosConfig.get(
        APIT_ENDPOINTS.CATEGORY_BY_TYPE("expense")
      );
      if (response.status == 200) {
        setCategories(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch expense categories:", error);
      toast.error(error.data?.message || "Failed to fetch expense categories");
    }
  };
  const handleAddExpense = async (expense) => {
    const { name, amount, icon, date, categoryId } = expense;
    if (!name.trim()) {
      toast.error("Please enter a Name");
      return;
    }

    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error("Please enter valid amount");
      return;
    }
    if (!date) {
      toast.error("Please select a date");
      return;
    }

    if (!categoryId) {
      toast.error("Please select a category");
      return;
    }

    const today = new Date().toISOString().split("T")[0];
    if (date > today) {
      toast.error("Date should not be in the future");
      return;
    }
    try {
      const response = await axiosConfig.post(APIT_ENDPOINTS.ADD_EXPENSE, {
        name,
        amount: Number(amount),
        date,
        icon,
        categoryId,
      });
      if (response.status == 201) {
        setOpenAddExpenseModel(false);
        toast.success("Expense added successfully");
        fetchExpenseDetails();
        fetchExpenseCategories();
      }
    } catch (err) {
      console.error("Error adding expense", err);
      toast.error(err.response?.data?.message || "Failed to add expense");
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axiosConfig.delete(APIT_ENDPOINTS.DELETE_EXPENSE(id));
      setOpenDeleteAlert({ show: false, data: null });
      toast.success("Expense deleted successfully");
      fetchExpenseDetails();
    } catch (err) {
      console.log("Error deleting expense", err);
      toast.error(err.response?.data?.message || "Failed to delete expense");
    }
  };

  const handleDownloadExpenseDetails = async () => {
    try {
      const reponse = await axiosConfig.get(
        APIT_ENDPOINTS.EXPENSE_EXCEL_DOWNLOAD,
        { responseType: "blob" }
      );
      let filename = "expense_details.xlsx";
      const url = window.URL.createObjectURL(new Blob([reponse.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success("Download expense details successfully");
    } catch (error) {
      console.error("Error downloading expense details:", error);
      toast.error(
        error.response?.data?.message || "Failed to download expense details"
      );
    }
  };

  const handleEmailExpenseDetails = async () => {
    try {
      const response = await axiosConfig.get(APIT_ENDPOINTS.EMAIL_EXPENSE);
      if (response.status === 200) {
        toast.success("Expense details emailed successfully");
      }
    } catch (err) {
      console.error("Error emailing expense detials", err);
      toast.error(err.response?.data?.message || "Failed to email expense");
    }
  };

  useEffect(() => {
    fetchExpenseDetails();
    fetchExpenseCategories();
  }, []);

  return (
    <div>
      {loading ? (
        <>
          <div className="fixed inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm z-50">
            <LoaderCircle className="animate-spin w-10 h-10 text-blue-600" />
          </div>
        </>
      ) : (
        <Dashboard activeMenu="Expense">
          <div className="my-5 mx-auto">
            <div className="grid grid-cols-1 gap-6">
              <>
                {!categories.some((c) => c.type === "expense") ? (
                  <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                    {/* Header */}
                    <div className="flex flex-row items-center justify-between gap-3">
                      <h5 className="text-base sm:text-lg font-semibold text-gray-800 whitespace-normal sm:whitespace-nowrap leading-tight">
                        No Expense Categories added yet. Add some Expense
                        Categories to get start
                      </h5>

                      <button
                        className="flex items-center cursor-pointer px-3 py-1.5 text-sm sm:px-4 sm:py-2 sm:text-base rounded-md bg-gray-200 hover:bg-gray-300text-gray-700 font-medium transition"
                        onClick={() => navigate("/category")}
                      >
                        GoTo Categories
                        <ArrowRight className="text-base" size={15} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {" "}
                    <div>
                      {/*Overview with expense line chart */}

                      <ExpenseOverview
                        transactions={expenseData}
                        onAddExpense={() => setOpenAddExpenseModel(true)}
                      />
                    </div>
                    <ExpenseList
                      transactions={expenseData}
                      onDelete={(id) =>
                        setOpenDeleteAlert({ show: true, data: id })
                      }
                      onDownload={handleDownloadExpenseDetails}
                      onEmail={handleEmailExpenseDetails}
                    />{" "}
                  </>
                )}
              </>

              {/**Add expense model */}
              <Model
                isOpen={openAddExpenseModel}
                onClose={() => setOpenAddExpenseModel(false)}
                title="Add Expense"
              >
                <AddExpenseForm
                  onAddExpense={(expense) => handleAddExpense(expense)}
                  categories={categories}
                />
              </Model>
              {/**Delete Expense model */}
              <Model
                isOpen={openDeleteAlert.show}
                onClose={() => setOpenDeleteAlert({ show: false, data: null })}
                title="Delete Expese"
              >
                <DeleteAlert
                  content="Are you sure want to delete this expense details?"
                  onDelete={() => deleteExpense(openDeleteAlert.data)}
                />
              </Model>
            </div>
          </div>
        </Dashboard>
      )}
    </div>
  );
};

export default Expense;
