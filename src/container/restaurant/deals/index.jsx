import { Box, Typography, Paper, Stack } from "@mui/material";
import DynamicTable from "../../../components/dynamicTable";
import { useState } from "react";
import { Search, Download, Plus } from "lucide-react";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import { useNavigate } from "react-router-dom";

// Sample deals data following the provided structure
const dealsData = [
  {
    id: "101",
    name: "Family Feast Deal",
    description: "2 Large Pizzas + 1 Drink + Garlic Bread",
    basePrice: 2800,
    discountPrice: 2200,
    isActive: true,
    image: "https://example.com/deal.jpg",
    category: "Pizza Combo",
    itemsCount: 3,
    createdAt: "2025-01-30",
    updatedAt: "2025-01-30",
    status: "Active"
  },
  {
    id: "102", 
    name: "Burger Special",
    description: "2 Beef Burgers + Fries + 2 Drinks",
    basePrice: 1800,
    discountPrice: 1400,
    isActive: true,
    image: "https://example.com/burger-deal.jpg",
    category: "Burger Combo",
    itemsCount: 4,
    createdAt: "2025-01-29",
    updatedAt: "2025-01-29",
    status: "Active"
  },
  {
    id: "103",
    name: "Biryani Bonanza",
    description: "Large Chicken Biryani + Raita + Drink",
    basePrice: 1500,
    discountPrice: 1200,
    isActive: false,
    image: "https://example.com/biryani-deal.jpg", 
    category: "Biryani Combo",
    itemsCount: 3,
    createdAt: "2025-01-28",
    updatedAt: "2025-01-28",
    status: "Inactive"
  }
];

const DealsManagement = () => {
  const navigate = useNavigate();
  const [deals, setDeals] = useState(dealsData);

  // Table headers similar to foods pattern
  const tableHeaders = [
    { id: "id", title: "Deal ID", align: "center" },
    { id: "foodInfo", title: "Deal Info", align: "left" },
    { id: "pricing", title: "Pricing", align: "center" },
    { id: "category", title: "Category", align: "center" },
    { id: "itemsCount", title: "Items", align: "center" },
    { id: "activityStatus", title: "Status", align: "center" },
    { id: "actions", title: "Actions", align: "center" },
  ];

  // Display rows for table
  const displayRows = [
    "id",
    "foodInfo", 
    "pricing",
    "category",
    "itemsCount",
    "activityStatus",
    "actions",
  ];

  // Action handlers following existing pattern
  const handleView = (deal) => {
    navigate(`/add-edit-deals/edit`, { state: { dealData: deal } });
  };

  const handleEdit = (deal) => {
    navigate(`/add-edit-deals/edit`, { state: { dealData: deal } });
  };

  const handleDelete = (deal) => {
    if (window.confirm(`Are you sure you want to delete ${deal.name}?`)) {
      setDeals((prevDeals) => prevDeals.filter((d) => d.id !== deal.id));
    }
  };

  // Status change handler
  const handleStatusChange = (deal, newStatus) => {
    setDeals((prevDeals) =>
      prevDeals.map((d) =>
        d.id === deal.id 
          ? { ...d, status: newStatus, isActive: newStatus === "Active" } 
          : d
      )
    );
  };

  const handleAddNew = () => {
    navigate("/add-edit-deals/add");
  };

  return (
    <Box    
      sx={{
        minHeight: "100vh",
      }}
    >
      <Box textAlign={"left"}>
        <Typography
          variant="h5"
          fontWeight="700"
          color="#1a202c"
          sx={{ fontSize: { xs: "1.5rem", md: "1.75rem" } }}
        >
          Deals Management
        </Typography>
        <Typography variant="body1" color="#6B7280" sx={{ fontSize: "12px" }}>
          Manage your combo deals and special offers. Create attractive deals to boost sales.
        </Typography>
      </Box>
      
      <Paper
        elevation={0}
        sx={{
          p: 0,
          mt: 3,
          borderRadius: "16px", 
          backgroundColor: "#fff",
          boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        }}
      >
        <Stack spacing={3} p={3}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            alignItems={{ xs: "stretch", md: "center" }}
            justifyContent="space-between"
            boxShadow={0}
          >
            <TextInput
              placeholder="Search deals..."
              InputStartIcon={<Search size={18} color="#6B7280" />}
              sx={{ width: { xs: "100%", md: "300px" } }}
            />

            <Box
              display={"flex"}
              gap={2}
              justifyContent={"flex-end"}
              width={{ xs: "100%", md: "30%" }}
              flexDirection={{ xs: "column", sm: "row" }}
            >
              <CustomButton
                btnLabel="Export"
                handlePressBtn={() => console.log("Export deals")}
                startIcon={<Download size={18} />}
                variant="authbutton"
                width="120px"
                height="36px"
                fullWidth={true}
              />
              <CustomButton
                btnLabel="Add New Deal"
                handlePressBtn={handleAddNew}
                startIcon={<Plus size={18} />}
                variant="authbutton"
                width="160px"
                height="40px"
                fullWidth={false}
              />
            </Box>
          </Stack>
        </Stack>

        <DynamicTable
          tableHeader={tableHeaders}
          tableData={deals}
          displayRows={displayRows}
          showPagination={true}
          isLoading={false}
          onDelete={handleDelete}
          onEdit={handleEdit}
          showDelete={true}
          onStatusChange={handleStatusChange}
        />
      </Paper>
    </Box>
  );
};

export default DealsManagement;
