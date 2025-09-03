import { Box, Typography, Paper, Stack, MenuItem } from "@mui/material";
import DynamicTable from "../../../components/dynamicTable";
import AddEditFoodCategoryDialog from "./addEditFoodCategory";
import { useState, useEffect } from "react";
import { Search, Filter, Plus } from "lucide-react";
import { useSnackbar } from "notistack";
import CustomSelect from "../../../components/customSelect";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import useDebounce from "../../../utils/useDebounce";
import {
  foodCategoryCreate,
  foodCategoryUpdate,
  foodCategoryDelete,
  foodCategoryList,
  foodCategoryStatusChange,
} from "../../../api/Modules/foodsCategory";

const CategoryManagement = () => {
  const { enqueueSnackbar } = useSnackbar();

  // State for category data
  const [categoryData, setCategoryData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // State for add/edit dialog
  const [addEditDialogOpen, setAddEditDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  // State for search and filter
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Debounced search query
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  // Fetch categories from API
  const fetchCategories = async (searchName = "", status = "") => {
    setIsLoading(true);
    try {
      const response = await foodCategoryList(status, searchName);
      if (response?.status === 200 || response?.status === 201) {
        setCategoryData(response.data.data.categories || []);
        setFilteredData(response.data.data.categories || []);
      } else {
        enqueueSnackbar(
          response?.data?.message || "Failed to fetch categories",
          {
            variant: "error",
          }
        );
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
      enqueueSnackbar("Error fetching categories", { variant: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  // Initial load and search effect
  useEffect(() => {
    fetchCategories(debouncedSearchQuery, statusFilter);
  }, [debouncedSearchQuery, statusFilter]);

  // Set filtered data directly from API response
  useEffect(() => {
    setFilteredData(categoryData);
  }, [categoryData]);

  // Handlers
  const handleSearch = (e) => setSearchQuery(e.target.value);
  const handleStatusFilter = (e) => setStatusFilter(e.target.value);

  const handleAdd = () => {
    setSelectedCategory(null);
    setIsEditMode(false);
    setAddEditDialogOpen(true);
  };

  const handleEdit = (cat) => {
    setSelectedCategory(cat);
    setIsEditMode(true);
    setAddEditDialogOpen(true);
  };

  const handleDelete = async (cat) => {
    if (
      window.confirm(
        `Are you sure you want to delete ${cat.foodInfo.name} category?`
      )
    ) {
      try {
        const response = await foodCategoryDelete(cat._id);
        if (response?.status === 200 || response?.status === 201) {
          enqueueSnackbar("Category deleted successfully", {
            variant: "success",
          });
          fetchCategories(debouncedSearchQuery, statusFilter);
        } else {
          enqueueSnackbar(
            response?.data?.message || "Failed to delete category",
            {
              variant: "error",
            }
          );
        }
      } catch (error) {
        console.error("Error deleting category:", error);
      }
    }
  };

  const handleStatusChange = async (category, newStatus) => {
    try {
      const response = await foodCategoryStatusChange(category._id, {
        status: newStatus,
      });
      if (response?.status === 200 || response?.status === 201) {
        enqueueSnackbar("Status updated successfully", { variant: "success" });
        fetchCategories(debouncedSearchQuery, statusFilter);
      } else {
        enqueueSnackbar(response?.data?.message || "Failed to update status", {
          variant: "error",
        });
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleSaveCategory = async (catDataToSave) => {
    setIsLoading(true);
    try {
      let response;
      if (isEditMode) {
        response = await foodCategoryUpdate(catDataToSave._id, catDataToSave);
      } else {
        response = await foodCategoryCreate(catDataToSave);
      }

      if (response?.status === 200 || response?.status === 201) {
        enqueueSnackbar(
          isEditMode
            ? "Category updated successfully"
            : "Category created successfully",
          { variant: "success" }
        );
        fetchCategories(debouncedSearchQuery, statusFilter);
        return true;
      } else {
        enqueueSnackbar(response?.data?.message, { variant: "error" });
        return false;
      }
    } catch (error) {
      console.error("Error saving category:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Table headers config
  const tableHeaders = [
    { id: "id", title: "ID", align: "center" },
    { id: "foodInfo", title: "Category Info", align: "left" },
    { id: "activityStatus", title: "Status", align: "center" },
    { id: "actions", title: "Actions", align: "center" },
  ];

  const displayRows = ["id", "foodInfo", "activityStatus", "actions"];

  return (
    <Box sx={{ p: 3 }}>
      {/* Page Header */}
      <Box sx={{ mb: 3 }} textAlign={"left"}>
        <Typography variant="h4" sx={{ fontWeight: "700" }}>
          Food Category Management
        </Typography>
        <Typography variant="body1" sx={{ color: "#666", fontSize: "12px" }}>
          Manage categories of food for your restaurant system.
        </Typography>
      </Box>

      {/* Main Content */}
      <Paper elevation={1} sx={{ borderRadius: "16px" }}>
        {/* Search and Filter Section */}
        <Stack spacing={2} sx={{ p: 3, borderBottom: "1px solid #E5E7EB" }}>
          <Stack
            direction="row"
            justifyContent={"space-between"}
            spacing={2}
            alignItems="center"
          >
            <TextInput
              placeholder="Search categories..."
              value={searchQuery}
              onChange={handleSearch}
              InputStartIcon={<Search size={20} color="#6B7280" />}
              width="300px"
              inputBgColor="#F9FAFB"
            />

            <Box
              display={"flex"}
              gap={2}
              justifyContent={"flex-end"}
              width={"38%"}
            >
              <CustomSelect
                placeholder="Filter by status"
                value={statusFilter}
                onChange={handleStatusFilter}
                icon={<Filter size={18} color="#6B7280" />}
              >
                <MenuItem value="">All Status</MenuItem>
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
              </CustomSelect>

              <CustomButton
                btnLabel="Add Category"
                handlePressBtn={handleAdd}
                startIcon={<Plus size={18} />}
                variant="authbutton"
                width="260px"
                height="36px"
                fullWidth={true}
              />
            </Box>
          </Stack>
        </Stack>

        {/* Dynamic Table */}
        <DynamicTable
          tableHeader={tableHeaders}
          tableData={filteredData}
          displayRows={displayRows}
          showPagination={true}
          isLoading={isLoading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          showDelete={true}
          onStatusChange={handleStatusChange}
        />
      </Paper>

      {/* Add/Edit Category Dialog */}
      <AddEditFoodCategoryDialog
        open={addEditDialogOpen}
        onClose={() => {
          setAddEditDialogOpen(false);
          setSelectedCategory(null);
          setIsEditMode(false);
        }}
        category={selectedCategory}
        isEditMode={isEditMode}
        onSave={handleSaveCategory}
      />
    </Box>
  );
};

export default CategoryManagement;
