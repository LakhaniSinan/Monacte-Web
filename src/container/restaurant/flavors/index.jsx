import { Box, Typography, Paper, Stack, MenuItem } from "@mui/material";
import DynamicTable from "../../../components/dynamicTable";
import AddEditFlavorDialog from "./addEditFlavors";
import { useState, useEffect } from "react";
import { Search, Filter, Plus } from "lucide-react";
import { useSnackbar } from "notistack";
import CustomSelect from "../../../components/customSelect";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import useDebounce from "../../../utils/useDebounce";
import {
  foodFlavorCreate,
  foodFlavorUpdate,
  foodFlavorDelete,
  foodFlavorList,
  foodFlavorStatusChange,
} from "../../../api/Modules/foodsFlavor";

const FlavorManagement = () => {
  const { enqueueSnackbar } = useSnackbar();
  
  // State for flavor data
  const [flavorData, setFlavorData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // State for add/edit dialog
  const [addEditDialogOpen, setAddEditDialogOpen] = useState(false);
  const [selectedFlavor, setSelectedFlavor] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  // State for search and filter
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Debounced search query
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  // Fetch flavors from API
  const fetchFlavors = async (searchName = "", status = "") => {
    setIsLoading(true);
    try {
      const response = await foodFlavorList(status, searchName);
      if (response?.status === 200 || response?.status === 201) {
        setFlavorData(response.data.data.foodFlavors || []);
        setFilteredData(response.data.data.foodFlavors || []);
      } else {
        enqueueSnackbar(
          response?.data?.message || "Failed to fetch flavors",
          { variant: "error" }
        );
      }
    } catch (error) {
      console.error("Error fetching flavors:", error);
      enqueueSnackbar("Error fetching flavors", { variant: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  // Initial load and search effect
  useEffect(() => {
    fetchFlavors(debouncedSearchQuery, statusFilter);
  }, [debouncedSearchQuery, statusFilter]);

  // Set filtered data directly from API response
  useEffect(() => {
    setFilteredData(flavorData);
  }, [flavorData]);

  // Handlers
  const handleSearch = (e) => setSearchQuery(e.target.value);
  const handleStatusFilter = (e) => setStatusFilter(e.target.value);

  const handleAdd = () => {
    setSelectedFlavor(null);
    setIsEditMode(false);
    setAddEditDialogOpen(true);
  };

  const handleEdit = (flavor) => {
    setSelectedFlavor(flavor);
    setIsEditMode(true);
    setAddEditDialogOpen(true);
  };

  const handleDelete = async (flavor) => {
    if (window.confirm(`Are you sure you want to delete ${flavor.name} flavor?`)) {
      try {
        const response = await foodFlavorDelete(flavor._id);
        if (response?.status === 200 || response?.status === 201) {
          enqueueSnackbar("Flavor deleted successfully", { variant: "success" });
          fetchFlavors(debouncedSearchQuery, statusFilter);
        } else {
          enqueueSnackbar(
            response?.data?.message || "Failed to delete flavor",
            { variant: "error" }
          );
        }
      } catch (error) {
        console.error("Error deleting flavor:", error);
        enqueueSnackbar("Error deleting flavor", { variant: "error" });
      }
    }
  };

  const handleStatusChange = async (flavor, newStatus) => {
    try {
      const response = await foodFlavorStatusChange(flavor._id, {
        status: newStatus,
      });
      if (response?.status === 200 || response?.status === 201) {
        enqueueSnackbar("Status updated successfully", { variant: "success" });
        fetchFlavors(debouncedSearchQuery, statusFilter);
      } else {
        enqueueSnackbar(response?.data?.message || "Failed to update status", {
          variant: "error",
        });
      }
    } catch (error) {
      console.error("Error updating status:", error);
      enqueueSnackbar("Error updating status", { variant: "error" });
    }
  };

  // Table headers config
  const tableHeaders = [
    { id: "id", title: "ID", align: "center" },
    { id: "flavorInfo", title: "Flavor Info", align: "left" },
    { id: "category", title: "Category", align: "center" },
    { id: "activityStatus", title: "Status", align: "center" },
    { id: "actions", title: "Actions", align: "center" },
  ];

  const displayRows = ["id", "flavorInfo", "category", "activityStatus", "actions"];

  return (
    <Box sx={{ p: 3 }}>
      {/* Page Header */}
      <Box sx={{ mb: 3 }} textAlign={"left"}>
        <Typography variant="h4" sx={{ fontWeight: "700" }}>
          Flavor Management
        </Typography>
        <Typography variant="body1" sx={{ color: "#666", fontSize: "12px" }}>
          Manage flavors for your food items in the restaurant system.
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
              placeholder="Search flavors..."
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
                btnLabel="Add Flavor"
                handlePressBtn={handleAdd}
                startIcon={<Plus size={18} />}
                variant="authbutton"
                width="160px"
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

      {/* Add/Edit Flavor Dialog */}
      <AddEditFlavorDialog
        open={addEditDialogOpen}
        onClose={() => {
          setAddEditDialogOpen(false);
          setSelectedFlavor(null);
          setIsEditMode(false);
        }}
        flavor={selectedFlavor}
        isEditMode={isEditMode}
        onSave={() => fetchFlavors()} // Just refresh the list
      />
    </Box>
  );
};

export default FlavorManagement;
