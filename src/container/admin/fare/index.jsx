import {
  Box,
  Typography,
  Paper,
  Stack,
  MenuItem,
  Avatar,
  Chip,
} from "@mui/material";
import DynamicTable from "../../../components/dynamicTable"; 
import AddEditFareDialog from "./addEditFareDialog";
import { useState, useEffect } from "react";
import {
  Search,
  Download,
  Filter,
  Plus,
  Car,
  DollarSign,
} from "lucide-react";
import CustomSelect from "../../../components/customSelect";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";

// Vehicle fare data structure
export const vehicleFares = [
  { 
    id: 1,
    image: "/images/vehicles/bike.png", 
    name: "Bike", 
    baseFare: 80, 
    perKilometer: 35,
    status: "Active",
    description: "Two-wheeler delivery service"
  },
  { 
    id: 2,
    image: "/images/vehicles/rickshaw.png", 
    name: "Rickshaw", 
    baseFare: 120, 
    perKilometer: 45,
    status: "Active",
    description: "Three-wheeler auto service"
  },
  { 
    id: 3,
    image: "/images/vehicles/mini-car.png", 
    name: "Mini Car", 
    baseFare: 150, 
    perKilometer: 55,
    status: "Active",
    description: "Compact car service"
  },
  { 
    id: 4,
    image: "/images/vehicles/sedan.png", 
    name: "Sedan", 
    baseFare: 200, 
    perKilometer: 65,
    status: "Active",
    description: "Luxury sedan service"
  },
  { 
    id: 5,
    image: "/images/vehicles/taxi.png", 
    name: "Taxi", 
    baseFare: 180, 
    perKilometer: 60,
    status: "Inactive",
    description: "Traditional taxi service"
  }
];

const FareManagement = () => {
  // State for fare data
  const [fareData, setFareData] = useState(vehicleFares);
  const [filteredData, setFilteredData] = useState(vehicleFares);
  
  // State for add/edit dialog
  const [addEditDialogOpen, setAddEditDialogOpen] = useState(false);
  const [selectedFare, setSelectedFare] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  // State for search and filter
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Filter and search logic
  useEffect(() => {
    let filtered = fareData;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter((fare) =>
        fare.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        fare.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter) {
      filtered = filtered.filter((fare) => fare.status === statusFilter);
    }

    setFilteredData(filtered);
  }, [fareData, searchQuery, statusFilter]);

  // Search handler
  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  // Filter handler
  const handleStatusFilter = (e) => {
    setStatusFilter(e.target.value);
  };

  // Export handler
  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "ID,Vehicle Name,Base Fare,Per KM Rate,Status,Description\n"
      + filteredData.map(fare => 
          `${fare.id},${fare.name},${fare.baseFare},${fare.perKilometer},${fare.status},"${fare.description}"`
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "vehicle_fares.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Table headers configuration
  const tableHeaders = [
    { id: "id", title: "ID", align: "center" },
    { id: "vehicleInfo", title: "Vehicle Info", align: "left" },
    { id: "fareDetails", title: "Fare Details", align: "center" },
    { id: "activityStatus", title: "Status", align: "center" },
    { id: "actions", title: "Actions", align: "center" },
  ];

  // Display rows configuration
  const displayRows = [
    "id",
    "vehicleInfo",
    "fareDetails", 
    "activityStatus",
    "actions",
  ];

  // Action handlers
  const handleAdd = () => {
    setSelectedFare(null);
    setIsEditMode(false);
    setAddEditDialogOpen(true);
  };

  const handleEdit = (fare) => {
    setSelectedFare(fare);
    setIsEditMode(true);
    setAddEditDialogOpen(true);
  };

  const handleDelete = (fare) => {
    if (window.confirm(`Are you sure you want to delete ${fare.name} fare?`)) {
      setFareData((prev) => prev.filter((f) => f.id !== fare.id));
    }
  };

  const handleStatusChange = (fareId, newStatus) => {
    setFareData((prev) =>
      prev.map((fare) =>
        fare.id === fareId ? { ...fare, status: newStatus } : fare
      )
    );
  };

  // Handle save fare (add/edit)
  const handleSaveFare = (fareDataToSave) => {
    if (isEditMode) {
      // Update existing fare
      setFareData((prev) =>
        prev.map((fare) =>
          fare.id === fareDataToSave.id ? { ...fare, ...fareDataToSave } : fare
        )
      );
    } else {
      // Add new fare
      const newFare = {
        ...fareDataToSave,
        id: Math.max(...fareData.map(f => f.id)) + 1,
      };
      setFareData((prev) => [...prev, newFare]);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Page Header */}
      <Box sx={{ mb: 3 }} textAlign={"left"}>
        <Typography variant="h4" sx={{ fontWeight: "700" }}>
          Fare Management
        </Typography>
        <Typography variant="body1" sx={{ color: "#666", fontSize: "12px" }}>
          Manage vehicle fares and pricing for different transport types.
        </Typography>
      </Box>

      {/* Main Content */}
      <Paper elevation={1} sx={{ borderRadius: "16px" }}>
        {/* Search and Filter Section */}
        <Stack spacing={2} sx={{ p: 3, borderBottom: "1px solid #E5E7EB" }}>
          <Stack direction="row" justifyContent="space-between" spacing={2} alignItems="center">
            {/* Search Input */}
            <TextInput
              placeholder="Search vehicles..."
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
              width={"50%"}
            >
              {/* Status Filter */}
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

              {/* Add New Fare Button */}
              <CustomButton
                btnLabel="Add Fare"
                handlePressBtn={handleAdd}
                startIcon={<Plus size={18} />}
                variant="authbutton"
                width="180px"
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

      {/* Add/Edit Fare Dialog */}
      <AddEditFareDialog
        open={addEditDialogOpen}
        onClose={() => {
          setAddEditDialogOpen(false);
          setSelectedFare(null);
          setIsEditMode(false);
        }}
        fare={selectedFare}
        isEditMode={isEditMode}
        onSave={handleSaveFare}
      />
    </Box>
  );
};

export default FareManagement;
