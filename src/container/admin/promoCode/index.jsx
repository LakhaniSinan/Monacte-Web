import { Box, Typography, Paper, Stack } from "@mui/material";
import DynamicTable from "../../../components/dynamicTable";
import AddEditPromoDialog from "./addEditPromoDialog";
import { useState, useEffect } from "react";
import { Search, Plus } from "lucide-react";
import { useSnackbar } from "notistack";
import CustomSelect from "../../../components/customSelect";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import useDebounce from "../../../utils/useDebounce";
import {
  createPromoCode,
  getAllPromos,
  getPromoById,
  updatePromo,
  deletePromo,
} from "../../../api/Modules/admin/promoCodeFn";

const PromoCodeManagement = () => {
  const { enqueueSnackbar } = useSnackbar();
  
  // State for promo data
  const [promoData, setPromoData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // State for add/edit dialog
  const [addEditDialogOpen, setAddEditDialogOpen] = useState(false);
  const [selectedPromo, setSelectedPromo] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  // State for search and filter
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  // Debounced search query
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  // Fetch promos from API
  const fetchPromos = async (searchCode = "", status = "", type = "") => {
    setIsLoading(true);
    try {
      const response = await getAllPromos();
      if (response?.status === 200 || response?.status === 201) {
        let promos = response.data.data.promos || response.data.data || [];
        
        // Apply client-side filtering if needed
        if (searchCode) {
          promos = promos.filter((promo) =>
            promo.code.toLowerCase().includes(searchCode.toLowerCase())
          );
        }
        
        if (status) {
          const isActive = status === "Active";
          promos = promos.filter((promo) => promo.isActive === isActive);
        }
        
        if (type) {
          promos = promos.filter((promo) => promo.discountType === type);
        }
        
        setPromoData(promos);
        setFilteredData(promos);
      } else {
        enqueueSnackbar(
          response?.data?.message || "Failed to fetch promo codes",
          { variant: "error" }
        );
      }
    } catch (error) {
      console.error("Error fetching promo codes:", error);
      enqueueSnackbar("Error fetching promo codes", { variant: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  // Initial load and search effect
  useEffect(() => {
    fetchPromos(debouncedSearchQuery, statusFilter, typeFilter);
  }, [debouncedSearchQuery, statusFilter, typeFilter]);

  // Set filtered data directly from API response
  useEffect(() => {
    setFilteredData(promoData);
  }, [promoData]);

  // Search handler
  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  // Filter handlers
  const handleStatusFilter = (e) => {
    setStatusFilter(e.target.value);
  };

  const handleTypeFilter = (e) => {
    setTypeFilter(e.target.value);
  };

  // Export handler
  const handleExport = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      "ID,Code,Discount Type,Discount Value,Max Discount,Expiry Date,Usage Limit,Used Count,Status,Created At\n" +
      filteredData
        .map(
          (promo) =>
            `${promo.id},"${promo.code}",${promo.discountType},${
              promo.discountValue
            },${promo.maxDiscount},${promo.expiryDate},${promo.usageLimit},${
              promo.usedCount
            },${promo.isActive ? "Active" : "Inactive"},${promo.createdAt}`
        )
        .join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "promo_codes.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Table headers configuration
  const tableHeaders = [
    { id: "id", title: "ID", align: "center" },
    { id: "promoInfo", title: "Promo Code", align: "left" },
    { id: "discountDetails", title: "Discount Details", align: "center" },
    { id: "usageStats", title: "Usage Stats", align: "center" },
    { id: "expiryDate", title: "Expiry Date", align: "center" },
    { id: "activityStatus", title: "Status", align: "center" },
    { id: "actions", title: "Actions", align: "center" },
  ];

  // Display rows configuration
  const displayRows = [
    "id",
    "promoInfo",
    "discountDetails",
    "usageStats",
    "expiryDate",
    "activityStatus",
    "actions",
  ];

  // Action handlers
  const handleAdd = () => {
    setSelectedPromo(null);
    setIsEditMode(false);
    setAddEditDialogOpen(true);
  };

  const handleEdit = (promo) => {
    setSelectedPromo(promo);
    setIsEditMode(true);
    setAddEditDialogOpen(true);
  };

  const handleDelete = async (promo) => {
    if (
      window.confirm(
        `Are you sure you want to delete promo code "${promo.code}"?`
      )
    ) {
      try {
        const response = await deletePromo(promo._id);
        if (response?.status === 200 || response?.status === 201) {
          enqueueSnackbar("Promo code deleted successfully", { variant: "success" });
          fetchPromos(debouncedSearchQuery, statusFilter, typeFilter);
        } else {
          enqueueSnackbar(
            response?.data?.message || "Failed to delete promo code",
            { variant: "error" }
          );
        }
      } catch (error) {
        console.error("Error deleting promo code:", error);
        enqueueSnackbar("Error deleting promo code", { variant: "error" });
      }
    }
  };

  const handleStatusChange = async (promo, newStatus) => {
    try {
      const response = await updatePromo(promo._id, {
        isActive: newStatus === "Active",
      });
      if (response?.status === 200 || response?.status === 201) {
        enqueueSnackbar("Status updated successfully", { variant: "success" });
        fetchPromos(debouncedSearchQuery, statusFilter, typeFilter);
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

  // Handle save promo (add/edit) - this will be called from the dialog
  const handleSavePromo = () => {
    // Just refresh the list after save
    fetchPromos(debouncedSearchQuery, statusFilter, typeFilter);
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Page Header */}
      <Box sx={{ mb: 3 }} textAlign={"left"}>
        <Typography variant="h4" sx={{ fontWeight: "700" }}>
          Promo Code Management
        </Typography>
        <Typography variant="body1" sx={{ color: "#666", fontSize: "12px" }}>
          Manage promotional codes, discounts and special offers for your
          platform.
        </Typography>
      </Box>

      {/* Main Content */}
      <Paper elevation={1} sx={{ borderRadius: "16px" }}>
        {/* Search and Filter Section */}
        <Stack spacing={2} sx={{ p: 3, borderBottom: "1px solid #E5E7EB" }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            spacing={2}
            alignItems="center"
          >
            {/* Search Input */}
            <TextInput
              placeholder="Search promo codes..."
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
              width={"30%"}
            >
              {/* Status Filter */}
              {/* <CustomSelect
                placeholder="Filter by status"
                value={statusFilter}
                onChange={handleStatusFilter}
                icon={<Filter size={18} color="#6B7280" />}
                width="150px"
              >
                <MenuItem value="">All Status</MenuItem>
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
              </CustomSelect> */}

              {/* Add New Promo Button */}
              <CustomButton
                btnLabel="Add Promo"
                handlePressBtn={handleAdd}
                startIcon={<Plus size={18} />}
                variant="authbutton"
                width="180px"
                height="36px"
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

      {/* Add/Edit Promo Dialog */}
      <AddEditPromoDialog
        open={addEditDialogOpen}
        onClose={() => {
          setAddEditDialogOpen(false);
          setSelectedPromo(null);
          setIsEditMode(false);
        }}
        promo={selectedPromo}
        isEditMode={isEditMode}
        onSave={handleSavePromo}
      />
    </Box>
  );
};

export default PromoCodeManagement;
