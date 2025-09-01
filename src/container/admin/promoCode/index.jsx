import { Box, Typography, Paper, Stack } from "@mui/material";
import DynamicTable from "../../../components/dynamicTable";
import AddEditPromoDialog from "./addEditPromoDialog";
import { useState, useEffect } from "react";
import { Search, Plus } from "lucide-react";
import CustomSelect from "../../../components/customSelect";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";

// Promo code data structure - matching database model
export const promoCodes = [
  {
    id: "1",
    code: "WELCOME50",
    discountType: "percentage",
    discountValue: 50,
    maxDiscount: 200,
    expiryDate: "2024-12-31",
    usageLimit: 1000,
    usedCount: 245,
    isActive: true,
    createdAt: "2024-01-15T00:00:00.000Z",
    updatedAt: "2024-01-15T00:00:00.000Z",
  },
  {
    id: "2",
    code: "FLAT100",
    discountType: "fixed",
    discountValue: 100,
    maxDiscount: 100,
    expiryDate: "2024-06-30",
    usageLimit: 500,
    usedCount: 89,
    isActive: true,
    createdAt: "2024-02-01T00:00:00.000Z",
    updatedAt: "2024-02-01T00:00:00.000Z",
  },
  {
    id: "3",
    code: "STUDENT20",
    discountType: "percentage",
    discountValue: 20,
    maxDiscount: 150,
    expiryDate: "2024-08-31",
    usageLimit: 2000,
    usedCount: 456,
    isActive: true,
    createdAt: "2024-01-15T00:00:00.000Z",
    updatedAt: "2024-01-15T00:00:00.000Z",
  },
  {
    id: "4",
    code: "SUMMER30",
    discountType: "percentage",
    discountValue: 30,
    maxDiscount: 300,
    expiryDate: "2024-08-31",
    usageLimit: 800,
    usedCount: 234,
    isActive: false,
    createdAt: "2024-04-25T00:00:00.000Z",
    updatedAt: "2024-04-25T00:00:00.000Z",
  },
  {
    id: "5",
    code: "FIRSTRIDE",
    discountType: "fixed",
    discountValue: 200,
    maxDiscount: 200,
    expiryDate: "2024-12-31",
    usageLimit: 1500,
    usedCount: 1245,
    isActive: true,
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2024-01-01T00:00:00.000Z",
  },
];

const PromoCodeManagement = () => {
  // State for promo data
  const [promoData, setPromoData] = useState(promoCodes);
  const [filteredData, setFilteredData] = useState(promoCodes);

  // State for add/edit dialog
  const [addEditDialogOpen, setAddEditDialogOpen] = useState(false);
  const [selectedPromo, setSelectedPromo] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  // State for search and filter
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  // Filter and search logic
  useEffect(() => {
    let filtered = promoData;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter((promo) =>
        promo.code.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter) {
      const isActive = statusFilter === "Active";
      filtered = filtered.filter((promo) => promo.isActive === isActive);
    }

    // Apply type filter
    if (typeFilter) {
      filtered = filtered.filter((promo) => promo.discountType === typeFilter);
    }

    setFilteredData(filtered);
  }, [promoData, searchQuery, statusFilter, typeFilter]);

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

  const handleDelete = (promo) => {
    if (
      window.confirm(
        `Are you sure you want to delete promo code "${promo.code}"?`
      )
    ) {
      setPromoData((prev) => prev.filter((p) => p.id !== promo.id));
    }
  };

  const handleStatusChange = (promoId, newStatus) => {
    setPromoData((prev) =>
      prev.map((promo) =>
        promo.id === promoId
          ? { ...promo, isActive: newStatus === "Active" }
          : promo
      )
    );
  };

  // Handle save promo (add/edit)
  const handleSavePromo = (promoDataToSave) => {
    if (isEditMode) {
      // Update existing promo
      setPromoData((prev) =>
        prev.map((promo) =>
          promo.id === promoDataToSave.id
            ? {
                ...promo,
                ...promoDataToSave,
                updatedAt: new Date().toISOString(),
              }
            : promo
        )
      );
    } else {
      // Add new promo
      const newPromo = {
        ...promoDataToSave,
        id: (Math.max(...promoData.map((p) => parseInt(p.id))) + 1).toString(),
        usedCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setPromoData((prev) => [...prev, newPromo]);
    }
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
          isLoading={false}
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
