import { Box, Typography, Paper, Stack, MenuItem } from "@mui/material";
import DynamicTable from "../../../components/dynamicTable";
import AddEditFoodCategoryDialog from "./addEditFoodCategory";
import { useState, useEffect } from "react";
import { Search, Filter, Plus } from "lucide-react";
import CustomSelect from "../../../components/customSelect";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import biryani from "../../../assets/biryani.jpg";
import pizza from "../../../assets/pizza.jpg";
import burger from "../../../assets/burgur.jpg";
import tikka from "../../../assets/tikka.jpg";

// Food category data structure
export const foodCategories = [
  {
    id: 1,
    image: biryani,
    name: "Biryani",
    status: "Active",
    description: "Delicious rice and meat dish loved by all",
  },
  {
    id: 2,
    image: pizza,
    name: "Pizza",
    status: "Active",
    description: "Cheesy Italian delight with multiple toppings",
  },
  {
    id: 3,
    image: burger,
    name: "Burger",
    status: "Inactive",
    description: "Classic fast food with juicy patty",
  },
  {
    id: 4,
    image: tikka,
    name: "Karahi",
    status: "Active",
    description: "Traditional spicy chicken karahi",
  },
  {
    id: 5,
    image: tikka,
    name: "Pasta",
    status: "Active",
    description: "Creamy Italian pasta with sauce",
  },
];

const CategoryManagement = () => {
  // State for category data
  const [categoryData, setCategoryData] = useState(foodCategories);
  const [filteredData, setFilteredData] = useState(foodCategories);

  // State for add/edit dialog
  const [addEditDialogOpen, setAddEditDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  // State for search and filter
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Filter and search logic
  useEffect(() => {
    let filtered = categoryData;

    if (searchQuery) {
      filtered = filtered.filter(
        (cat) =>
          cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          cat.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (statusFilter) {
      filtered = filtered.filter((cat) => cat.status === statusFilter);
    }

    setFilteredData(filtered);
  }, [categoryData, searchQuery, statusFilter]);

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

  const handleDelete = (cat) => {
    if (
      window.confirm(`Are you sure you want to delete ${cat.name} category?`)
    ) {
      setCategoryData((prev) => prev.filter((c) => c.id !== cat.id));
    }
  };

  const handleStatusChange = (catId, newStatus) => {
    setCategoryData((prev) =>
      prev.map((cat) =>
        cat.id === catId ? { ...cat, status: newStatus } : cat
      )
    );
  };

  const handleSaveCategory = (catDataToSave) => {
    if (isEditMode) {
      setCategoryData((prev) =>
        prev.map((cat) =>
          cat.id === catDataToSave.id ? { ...cat, ...catDataToSave } : cat
        )
      );
    } else {
      const newCat = {
        ...catDataToSave,
        id: Math.max(...categoryData.map((c) => c.id)) + 1,
      };
      setCategoryData((prev) => [...prev, newCat]);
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
          isLoading={false}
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
