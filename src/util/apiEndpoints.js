export const BASE_URL = "https://money-saver-backend-3.onrender.com/api/v1.0";
// export const BASE_URL = "http://localhost:8080/api/v1.0";
const CLOUDNARY_CLOUD_NAME = "dlfdi9eo9";

export const APIT_ENDPOINTS = {
  LOGIN: "/login",
  REGISTER: "/register",
  GET_USER_INFO: "/profile",
  GET_ALL_CATEGORIES: "/categories",
  ADD_CATEGORY: "/categories",
  UPDATE_CATEGORY: (categoryId) => `/categories/${categoryId}`,
  GET_ALL_INCOMES: "/incomes",
  GET_ALL_EXPENSES: "/expenses",
  CATEGORY_BY_TYPE: (type) => `/categories/${type}`,
  ADD_INCOME: "/incomes",
  ADD_EXPENSE: "/expenses",
  DELETE_INCOME: (incomeId) => `/incomes/${incomeId}`,
  DELETE_EXPENSE: (expenseId) => `/expenses/${expenseId}`,
  INCOME_EXCEL_DOWNLOAD: "excel/download/income",
  EXPENSE_EXCEL_DOWNLOAD: "excel/download/expense",
  EMAIL_INCOME: "/email/income-excel",
  EMAIL_EXPENSE: "/email/expense-excel",
  APPLY_FILTER: "/filter",
  DASHBOARD_DATA: "/dashboard",
  UPLOAD_IMAGE: `https://api.cloudinary.com/v1_1/${CLOUDNARY_CLOUD_NAME}/image/upload`,
};
