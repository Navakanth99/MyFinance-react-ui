import { LoaderCircle, Plus } from "lucide-react";
import Dashboard from "../components/Dashboard";
import { useUser } from "../Hooks/useUser";
import CategoryList from "../components/CategoryList";
import { useEffect, useState } from "react";
import axiosConfig from "../util/axiosConfig";
import { APIT_ENDPOINTS } from "../util/apiEndpoints";
import { toast } from "react-toastify";
import Model from "../components/Model";
import AddCategoryForm from "../components/AddCategoryForm";

const Category = () => {
  useUser();
  const [loading, setLoading] = useState(false);
  const [categoryData, setCategoryData] = useState([]);
  const [openAddCategoryModel, setOpenAddCategoryModel] = useState(false);
  const [openEditCategoryModel, setOpenEditCategoryModel] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const fetchCategoryDetails = async () => {
    if (loading) {
      return;
    }
    setLoading(true);
    try {
      const response = await axiosConfig.get(APIT_ENDPOINTS.GET_ALL_CATEGORIES);
      if (response.status === 200) {
        setCategoryData(response.data);
      }
    } catch (err) {
      console.error("Something went wrong. Please try again", err);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchCategoryDetails();
  }, []);

  const handleAddCategory = async (category) => {
    const { name, type, icon } = category;

    if (!name.trim()) {
      toast.error("Category Name is required");
      return;
    }
    //check if the category already exists
    const isDuplicate = categoryData.some((category) => {
      return category.name.toLowerCase() === name.trim().toLowerCase();
    });

    if (isDuplicate) {
      toast.error("Category name is already present");
      return;
    }
    try {
      const response = await axiosConfig.post(APIT_ENDPOINTS.ADD_CATEGORY, {
        name,
        type,
        icon,
      });
      if (response.status === 201) {
        toast.success("Category added Successfully");
        setOpenAddCategoryModel(false);
        fetchCategoryDetails();
      }
    } catch (err) {
      console.error("Error adding Category", err);
      toast.error(err.response?.data?.message || "Failed to add Category");
    }
  };

  const handleEditCategory = (categoryToEdit) => {
    setSelectedCategory(categoryToEdit);
    setOpenEditCategoryModel(categoryToEdit);
  };
  const handleUpdateCategory = async (updateCategory) => {
    const { id, name, type, icon } = updateCategory;

    if (!name.trim()) {
      toast.error("Category Name is required");
      return;
    }
    if (!id) {
      toast.error("Category Id is missing for update");
      return;
    }
    try {
      await axiosConfig.put(APIT_ENDPOINTS.UPDATE_CATEGORY(id), {
        name,
        type,
        icon,
      });

      setOpenEditCategoryModel(false);
      setSelectedCategory(null);
      toast.success("Category updated successfully");
      fetchCategoryDetails();
    } catch (err) {
      console.error(
        "Error in updating Category",
        err.response?.data?.message || err.message
      );
      toast.error(err.response?.data?.message || "Failed to update category");
    }
  };
  return (
    <div>
      {loading ? (
        <>
          <div className="fixed inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm z-50">
            <LoaderCircle className="animate-spin w-10 h-10 text-blue-600" />
          </div>
        </>
      ) : (
        <Dashboard activeMenu="Category">
          <div className="my-5 mx-auto">
            {/*Add button to add category */}
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl sm:text-2xl font-semibold">
                All Categories
              </h2>

              <button
                onClick={() => setOpenAddCategoryModel(true)}
                className="
      cursor-pointer flex items-center gap-1
      bg-green-100 text-green-600
      px-2 py-1.5 text-sm             
      sm:px-3 sm:py-2 sm:text-base    
      rounded-md hover:bg-green-200 transition
    "
              >
                <Plus size={14} className="sm:w-4 sm:h-4" />
                Add Category
              </button>
            </div>

            {/*Category List */}
            <CategoryList
              categories={categoryData}
              onEditCategory={handleEditCategory}
            />
            {/*Adding category model */}
            <Model
              isOpen={openAddCategoryModel}
              onClose={() => setOpenAddCategoryModel(false)}
              title="Add Category"
            >
              <AddCategoryForm onAddCategory={handleAddCategory} />
            </Model>
            {/*Update Category model */}
            <Model
              onClose={() => {
                setOpenEditCategoryModel(false);
                setSelectedCategory(false);
              }}
              isOpen={openEditCategoryModel}
              title="Update Category"
            >
              <AddCategoryForm
                initialCategoryData={selectedCategory}
                onAddCategory={handleUpdateCategory}
                isEditing={true}
              />
            </Model>
          </div>
        </Dashboard>
      )}
    </div>
  );
};

export default Category;
