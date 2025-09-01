import { Box, Typography, Paper, Stack, MenuItem } from "@mui/material";
import DynamicTable from "../../../components/dynamicTable";
import { useState } from "react";
import { Search, Download, Filter } from "lucide-react";
import CustomSelect from "../../../components/customSelect";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import { useNavigate } from "react-router-dom";
import license from "../../../assets/licence.jpg";
const DriverManagement = () => {
  const navigate = useNavigate();

  // Drivers data with proper structure
  const [drivers, setDrivers] = useState([
    {
      id: 1,
      name: "James Smith",
      email: "james.smith@example.co.uk",
      phone: "+44 7700 900123",
      image: "https://randomuser.me/api/portraits/men/32.jpg", // UK driver photo
      licenseNumber: "UKD-654321",
      licenseImage: license,
      carNumber: "LON-2024-AB12",
      carModel: "Toyota Prius 2019",
      carType: "Hybrid",
      address: "221B Baker Street, London",
      dob: "1988-04-21",
      joinedDate: "2023-12-10",
      isApproved: true,
      status: "Active",
      isAvailable: true,
      totalTrips: 1450,
      rating: 4.9,
      emergencyContactName: "Sarah Smith",
      emergencyContact: "+44 7700 800456",
      bankAccount: "GB29NWBK60161331926819",
      bankName: "NatWest Bank",
    },
    {
      id: 2,
      name: "Oliver Johnson",
      email: "oliver.johnson@example.co.uk",
      phone: "+44 7700 123456",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      licenseNumber: "UKD-987654",
      licenseImage: license,
      carNumber: "MAN-2023-CD34",
      carModel: "Ford Focus 2021",
      carType: "Hatchback",
      address: "Oxford Road, Manchester",
      dob: "1990-09-15",
      joinedDate: "2024-01-15",
      isApproved: true,
      status: "Active",
      isAvailable: false,
      totalTrips: 980,
      rating: 4.7,
      emergencyContactName: "Emily Johnson",
      emergencyContact: "+44 7700 456789",
      bankAccount: "GB82WEST12345698765432",
      bankName: "Barclays Bank",
    },
    {
      id: 3,
      name: "William Brown",
      email: "william.brown@example.co.uk",
      phone: "+44 7700 567890",
      image: "https://randomuser.me/api/portraits/men/12.jpg",
      licenseNumber: "UKD-112233",
      licenseImage: license,
      carNumber: "BIR-2022-EF56",
      carModel: "Vauxhall Astra 2020",
      carType: "Sedan",
      address: "High Street, Birmingham",
      dob: "1993-02-10",
      joinedDate: "2024-03-18",
      isApproved: false,
      status: "Pending",
      isAvailable: false,
      totalTrips: 0,
      rating: 0,
      emergencyContactName: "Laura Brown",
      emergencyContact: "+44 7700 678901",
      bankAccount: "GB29LOYD30961301234567",
      bankName: "Lloyds Bank",
    },
    {
      id: 4,
      name: "George Wilson",
      email: "george.wilson@example.co.uk",
      phone: "+44 7700 876543",
      image: "https://randomuser.me/api/portraits/men/28.jpg",
      licenseNumber: "UKD-445566",
      licenseImage: license,
      carNumber: "LIV-2021-GH78",
      carModel: "Nissan Qashqai 2018",
      carType: "SUV",
      address: "Albert Dock, Liverpool",
      dob: "1987-07-11",
      joinedDate: "2024-04-02",
      isApproved: true,
      status: "Inactive",
      isAvailable: false,
      totalTrips: 420,
      rating: 4.3,
      emergencyContactName: "Rachel Wilson",
      emergencyContact: "+44 7700 112244",
      bankAccount: "GB12MONZ12345678901234",
      bankName: "Monzo Bank",
    },
    {
      id: 5,
      name: "Thomas Evans",
      email: "thomas.evans@example.co.uk",
      phone: "+44 7700 334455",
      image: "https://randomuser.me/api/portraits/men/50.jpg",
      licenseNumber: "UKD-778899",
      licenseImage: license,
      carNumber: "GLA-2024-IJ90",
      carModel: "Tesla Model 3 2022",
      carType: "Electric",
      address: "Argyle Street, Glasgow",
      dob: "1992-12-05",
      joinedDate: "2024-05-12",
      isApproved: true,
      status: "Active",
      isAvailable: true,
      totalTrips: 640,
      rating: 4.8,
      emergencyContactName: "Olivia Evans",
      emergencyContact: "+44 7700 556677",
      bankAccount: "GB09REVO00987654321098",
      bankName: "Revolut Bank",
    },
  ]);

  const tableHeaders = [
    { id: "id", title: "ID", align: "center" },
    { id: "driverInfo", title: "Driver Info", align: "left" },
    { id: "contact", title: "Contact", align: "center" },
    { id: "approvalStatus", title: "Approval", align: "center" },
    { id: "status", title: "Status", align: "center" },
    { id: "actions", title: "Actions", align: "center" },
  ];

  const displayRows = [
    "id",
    "driverInfo",
    "contact",
    "approvalStatus",
    "activityStatus",
    "actions",
  ];

  // Handlers
  const handleView = (driver) => {
    navigate(`/driver-details/${driver.id}`, {
      state: { driver: driver },
    });
  };

  const handleDelete = (driver) => {
    if (window.confirm(`Are you sure you want to delete ${driver.name}?`)) {
      setDrivers((prev) => prev.filter((d) => d.id !== driver.id));
    }
  };

  const handleStatusChange = (driverId, newStatus) => {
    setDrivers((prev) =>
      prev.map((d) => (d.id === driverId ? { ...d, status: newStatus } : d))
    );
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }} textAlign={"left"}>
        <Typography variant="h4" sx={{ fontWeight: "700" }}>
          Driver Management
        </Typography>
        <Typography variant="body1" sx={{ color: "#666", fontSize: "12px" }}>
          View and manage drivers for ride-hailing services.
        </Typography>
      </Box>

      <Paper elevation={1} sx={{ borderRadius: "16px" }}>
        <Stack spacing={2} sx={{ p: 3, borderBottom: "1px solid #E5E7EB" }}>
          <Stack direction="row" justifyContent="space-between" spacing={2} alignItems="center">
            <TextInput
              placeholder="Search drivers..."
              onChange={(e) => console.log("Search query:", e.target.value)}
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
              <CustomSelect
                placeholder="Filter by status"
                onChange={(e) => console.log("Status filter:", e.target.value)}
                icon={<Filter size={18} color="#6B7280" />}
              >
                <MenuItem value="">All Status</MenuItem>
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Rejected">Rejected</MenuItem>
              </CustomSelect>

              <CustomButton
                btnLabel="Export"
                handlePressBtn={() => console.log("Export clicked")}
                startIcon={<Download size={18} />}
                variant="authbutton"
                width="120px"
                height="36px"
                fullWidth={true}
                sx={{ ml: "auto" }}
              />
            </Box>
          </Stack>
        </Stack>

        <DynamicTable
          tableHeader={tableHeaders}
          tableData={drivers}
          displayRows={displayRows}
          showPagination={true}
          isLoading={false}
          onDelete={handleDelete}
          onViewClick={handleView}
          showDelete={true}
          onStatusChange={handleStatusChange}
        />
      </Paper>
    </Box>
  );
};

export default DriverManagement;
