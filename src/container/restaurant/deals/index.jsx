import { Box, Typography, Paper, Stack } from "@mui/material";
import DynamicTable from "../../../components/dynamicTable";
import { useState, useEffect } from "react";
import { Search, Download, Plus } from "lucide-react";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import { useNavigate } from "react-router-dom";
import { dealsList, dealsDelete } from "../../../api/Modules/dealsFn";
import { useSnackbar } from "notistack";

const DealsManagement = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch deals on component mount
  useEffect(() => {
    fetchDeals();
  }, []);

  // Fetch deals from API
  const fetchDeals = async () => {
    setLoading(true);
    try {
      const response = await dealsList(searchTerm);
      if (response?.data?.status === "success") {
        setDeals(response.data.data.deals || []);
      }
    } catch (error) {
      console.error("Error fetching deals:", error);
      enqueueSnackbar("Failed to fetch deals", { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  // Handle search with debouncing
  const handleSearch = (value) => {
    setSearchTerm(value);
    const timeoutId = setTimeout(() => {
      fetchDeals();
    }, 500);
    return () => clearTimeout(timeoutId);
  };

  const tableHeaders = [
    { id: "id", title: "Deal ID", align: "center" },
    { id: "dealInfo", title: "Deal Info", align: "left" },
    { id: "pricing", title: "Pricing", align: "center" },
    { id: "category", title: "Category", align: "center" },
    { id: "foods", title: "Foods", align: "center" },
    { id: "status", title: "Status", align: "center" },
    { id: "actions", title: "Actions", align: "center" },
  ];

  const displayRows = [
    "id",
    "dealInfo", 
    "pricing",
    "category",
    "foods",
    "status",
    "actions",
  ];

  const handleView = (deal) => {
    navigate(`/add-edit-deals/edit`, { state: { dealData: deal } });
  };

  const handleEdit = (deal) => {
    navigate(`/add-edit-deals/edit`, { state: { dealData: deal } });
  };

  const handleDelete = async (deal) => {
    if (window.confirm(`Are you sure you want to delete ${deal.name}?`)) {
      try {
        const response = await dealsDelete(deal._id);
        if (response?.data?.status === "success") {
          enqueueSnackbar("Deal deleted successfully!", { variant: "success" });
          fetchDeals();
        } else {
          enqueueSnackbar(response?.data?.message || "Failed to delete deal", {
            variant: "error",
          });
        }
      } catch (error) {
        console.error("Error deleting deal:", error);
        enqueueSnackbar("Failed to delete deal", { variant: "error" });
      }
    }
  };

  const handleStatusChange = (deal, newStatus) => {
    setDeals((prevDeals) =>
      prevDeals.map((d) =>
        d._id === deal._id 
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
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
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
          isLoading={loading}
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
