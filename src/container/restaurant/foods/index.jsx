import { Box, Typography, Paper, Stack } from "@mui/material";
import DynamicTable from "../../../components/dynamicTable";
import { useState } from "react";
import { Search, Download, Plus } from "lucide-react";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import { useNavigate } from "react-router-dom";
import FoodData from "../../../data/FoodData";

const FoodManagement = () => {
  const navigate = useNavigate();
  const [foodsData, setFoodsData] = useState(FoodData);

  // Table headers following existing pattern
  const tableHeaders = [
    { id: "id", title: "ID", align: "center" },
    { id: "foodInfo", title: "Food Info", align: "left" },
    { id: "price", title: "Price", align: "center" },
    { id: "category", title: "Category", align: "center" },
    { id: "rating", title: "Rating", align: "center" },
    { id: "activityStatus", title: "Status", align: "center" },
    { id: "actions", title: "Actions", align: "center" },
  ];

  // Display rows following existing pattern
  const displayRows = [
    "id",
    "foodInfo",
    "price",
    "category",
    "rating",
    "activityStatus",
    "actions",
  ];

  // Action handlers
  const handleView = (food) => {
    navigate(`/add-food/edit`, { state: { foodData: food } });
  };

  const handleEdit = (food) => {
    navigate(`/add-food/edit`, { state: { foodData: food } });
  };

  const handleDelete = (food) => {
    if (window.confirm("Are you sure you want to delete this food item?")) {
      setFoodsData((prevFoods) => prevFoods.filter((f) => f.id !== food.id));
    }
  };

  // Status change handler
  const handleStatusChange = (food, newStatus) => {
    setFoodsData((prevFoods) =>
      prevFoods.map((f) => (f.id === food.id ? { ...f, status: newStatus } : f))
    );
  };

  const handleAddNew = () => {
    navigate("/add-food/add");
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
          Food Management
        </Typography>
        <Typography variant="body1" color="#6B7280" sx={{ fontSize: "12px" }}>
          Manage your food items here. Add, edit, and delete food items.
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
              placeholder="Search foods..."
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
                handlePressBtn={() => console.log("Export foods")}
                startIcon={<Download size={18} />}
                variant="authbutton"
                width="120px"
                height="36px"
                fullWidth={true}
              />
              <CustomButton
                btnLabel="Add New Food"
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
          tableData={foodsData}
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

export default FoodManagement;
