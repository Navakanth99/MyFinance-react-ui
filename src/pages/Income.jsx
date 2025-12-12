import { useEffect, useState } from "react";
import Dashboard from "../components/Dashboard";
import { useUser } from "../Hooks/useUser";
import axiosConfig from "../util/axiosConfig";
import { APIT_ENDPOINTS } from "../util/apiEndpoints";
import { toast } from "react-toastify";
import IncomeList from "../components/IncomeList";
import Model from "../components/Model";
import { ArrowRight, LoaderCircle, Plus } from "lucide-react";
import AddIncomeForm from "../components/AddIncomeForm";
import DeleteAlert from "../components/DeleteAlert";
import IncomeOverview from "../components/IncomeOverview";
import { useNavigate } from "react-router-dom";

const Income = () => {
  useUser();
  const [incomeData, setIncomeData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openAddIncomeModel, setOpenAddIncomeModel] = useState(false);
  const navigate = useNavigate();
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  });

  //Fetch income details from the API
  const fetchIncomeDetails = async () => {
    if (loading) return;

    setLoading(true);

    try {
      const response = await axiosConfig.get(APIT_ENDPOINTS.GET_ALL_INCOMES);
      if (response.status == 200) {
        setIncomeData(response.data);
      }
    } catch (err) {
      console.error("Failed to fetch incomes", err);
      toast.error(err.response?.data?.message || "Failed to fetch incomes");
    } finally {
      setLoading(false);
    }
  };

  //fetch categories income

  const fetchIncomeCategories = async () => {
    try {
      const response = await axiosConfig.get(
        APIT_ENDPOINTS.CATEGORY_BY_TYPE("income")
      );
      if (response.status == 200) {
        setCategories(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch income categories:", error);
      toast.error(error.data?.message || "Failed to fetch income categories");
    }
  };
  const handleAddIncome = async (income) => {
    const { name, amount, icon, date, categoryId } = income;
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
      const response = await axiosConfig.post(APIT_ENDPOINTS.ADD_INCOME, {
        name,
        amount: Number(amount),
        date,
        icon,
        categoryId,
      });
      if (response.status == 201) {
        setOpenAddIncomeModel(false);
        toast.success("Income added successfully");
        fetchIncomeDetails();
        fetchIncomeCategories();
      }
    } catch (err) {
      console.error("Error adding income", err);
      toast.error(err.response?.data?.message || "Failed to add income");
    }
  };

  const deleteIncome = async (id) => {
    try {
      await axiosConfig.delete(APIT_ENDPOINTS.DELETE_INCOME(id));
      setOpenDeleteAlert({ show: false, data: null });
      toast.success("Income deleted successfully");
      fetchIncomeDetails();
    } catch (err) {
      console.log("Error deleting income", err);
      toast.error(err.response?.data?.message || "Failed to delete income");
    }
  };

  const handleDownloadIncomeDetails = async () => {
    try {
      const reponse = await axiosConfig.get(
        APIT_ENDPOINTS.INCOME_EXCEL_DOWNLOAD,
        { responseType: "blob" }
      );
      let filename = "income_details.xlsx";
      const url = window.URL.createObjectURL(new Blob([reponse.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success("Download income details successfully");
    } catch (error) {
      console.error("Error downloading income details:", error);
      toast.error(
        error.response?.data?.message || "Failed to download income details"
      );
    }
  };

  const handleEmailIncomeDetails = async () => {
    try {
      const response = await axiosConfig.get(APIT_ENDPOINTS.EMAIL_INCOME);
      if (response.status === 200) {
        toast.success("Income details emailed successfully");
      }
    } catch (err) {
      console.error("Error emailing income detials", err);
      toast.error(err.response?.data?.message || "Failed to email income");
    }
  };

  useEffect(() => {
    fetchIncomeDetails();
    fetchIncomeCategories();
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
        <Dashboard activeMenu="Income">
          <div className="my-5 mx-auto">
            <div className="grid grid-cols-1 gap-6">
              {!categories.some((c) => c.type === "income") ? (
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
                  {/*Overview with income line chart */}
                  <div>
                    <IncomeOverview
                      transactions={incomeData}
                      onAddIncome={() => setOpenAddIncomeModel(true)}
                    />
                  </div>
                  <IncomeList
                    transactions={incomeData}
                    onDelete={(id) =>
                      setOpenDeleteAlert({ show: true, data: id })
                    }
                    onDownload={handleDownloadIncomeDetails}
                    onEmail={handleEmailIncomeDetails}
                  />
                </>
              )}

              {/**Add income model */}
              <Model
                isOpen={openAddIncomeModel}
                onClose={() => setOpenAddIncomeModel(false)}
                title="Add Income"
              >
                <AddIncomeForm
                  onAddIncome={(income) => handleAddIncome(income)}
                  categories={categories}
                />
              </Model>
              {/**Delete Income model */}
              <Model
                isOpen={openDeleteAlert.show}
                onClose={() => setOpenDeleteAlert({ show: false, data: null })}
                title="Delete Income"
              >
                <DeleteAlert
                  content="Are you sure want to delete this income details?"
                  onDelete={() => deleteIncome(openDeleteAlert.data)}
                />
              </Model>
            </div>
          </div>
        </Dashboard>
      )}
    </div>
  );
};

export default Income;
