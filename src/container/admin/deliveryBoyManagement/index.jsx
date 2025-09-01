import {
  Box,
  Typography,
  Paper,
  Stack,
  MenuItem,
  Avatar,
  Chip,
  Grid,
  Card,
  CardContent,
  Divider,
  Button,
} from "@mui/material";
import DynamicTable from "../../../components/dynamicTable";
import { useState } from "react";
import {
  Search,
  Download,
  Filter,
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Car,
  Star,
  CheckCircle,
  XCircle,
  User,
  CreditCard,
  Shield,
} from "lucide-react";
import CustomSelect from "../../../components/customSelect";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import { useNavigate } from "react-router-dom";
import license from "../../../assets/licence.jpg";

const DeliveryBoyManagement = () => {
  const navigate = useNavigate();
  // Delivery boys data with proper structure
  const [deliveryBoys, setDeliveryBoys] = useState([
    {
      id: 1,
      name: "Ahmed Ali",
      email: "ahmed.ali@example.com",
      phone: "+92 300 1234567",
      image: "https://picsum.photos/200?random=31",
      bikeLicense: license,
      bikeNumber: "KHI-2024-1234",
      address: "Gulshan-e-Iqbal, Block 6, Karachi",
      latitude: 24.8607,
      longitude: 67.0011,
      isApproved: true,
      status: "Active",
      isAvailable: true,
      totalDeliveries: 560,
      rating: 4.6,
      cnic: "42101-1234567-8",
      dob: "1995-05-14",
      joinedDate: "2024-01-10",
      emergencyContactName: "Fatima Ali",
      emergencyContact: "+92 300 7654321",
      bankAccount: "PK36SCBL0000001123456702",
      bankName: "Standard Chartered",
    },
    {
      id: 2,
      name: "Muhammad Hassan",
      email: "m.hassan@example.com",
      phone: "+92 301 9876543",
      image: "https://picsum.photos/200?random=32",
      bikeLicense: license,
      bikeNumber: "LHR-2024-5678",
      address: "DHA Phase 5, Lahore",
      latitude: 31.5204,
      longitude: 74.3587,
      isApproved: true,
      status: "Active",
      isAvailable: false,
      totalDeliveries: 780,
      rating: 4.8,
      cnic: "35202-9876543-2",
      dob: "1994-11-20",
      joinedDate: "2024-02-05",
      emergencyContactName: "Aisha Hassan",
      emergencyContact: "+92 301 1122334",
      bankAccount: "PK19HBLB0000001234567890",
      bankName: "Habib Bank",
      image: "https://picsum.photos/200?random=32",
    },
    {
      id: 3,
      name: "Usman Khan",
      email: "usman.khan@example.com",
      phone: "+92 302 4455667",
      image: "https://picsum.photos/200?random=33",
      bikeLicense: license,
      bikeNumber: "ISB-2024-9012",
      address: "F-8/3, Islamabad",
      latitude: 33.6844,
      longitude: 73.0479,
      isApproved: false,
      status: "Pending",
      isAvailable: false,
      totalDeliveries: 0,
      rating: 0,
      cnic: "61101-5555555-5",
      dob: "1997-03-05",
      joinedDate: "2024-03-18",
      emergencyContactName: "Zainab Khan",
      emergencyContact: "+92 302 7788990",
      bankAccount: "PK42MCBL0000001234567890",
      bankName: "MCB Bank",
      image: "https://picsum.photos/200?random=33",
    },
    {
      id: 4,
      name: "Ali Raza",
      email: "ali.raza@example.com",
      phone: "+92 303 7766554",
      image: "https://picsum.photos/200?random=34",
      bikeLicense: license,
      bikeNumber: "RWP-2024-3456",
      address: "Saddar, Rawalpindi",
      latitude: 33.5651,
      longitude: 73.0169,
      isApproved: true,
      status: "Inactive",
      isAvailable: false,
      totalDeliveries: 320,
      rating: 4.1,
      cnic: "61101-7777777-7",
      dob: "1993-07-22",
      joinedDate: "2024-04-02",
      emergencyContactName: "Maryam Raza",
      emergencyContact: "+92 303 2233445",
      bankAccount: "PK25ABPA0000001234567890",
      bankName: "Allied Bank",
      image: "https://picsum.photos/200?random=34",
    },
    {
      id: 5,
      name: "Hassan Sheikh",
      email: "hassan.sheikh@example.com",
      phone: "+92 304 1113332",
      image: "https://picsum.photos/200?random=35",
      bikeLicense: license,
      bikeNumber: "KHI-2024-7890",
      address: "Clifton, Block 2, Karachi",
      latitude: 24.8248,
      longitude: 67.0312,
      isApproved: true,
      status: "Active",
      isAvailable: true,
      totalDeliveries: 640,
      rating: 4.7,
      cnic: "42101-1111111-1",
      dob: "1996-09-10",
      joinedDate: "2024-05-12",
      emergencyContactName: "Amina Sheikh",
      emergencyContact: "+92 304 3344556",
      bankAccount: "PK18UBLP0000001234567890",
      bankName: "UBL Bank",
      image: "https://picsum.photos/200?random=35",
    },
  ]);

  const tableHeaders = [
    { id: "id", title: "ID", align: "center" },
    { id: "riderInfo", title: "Delivery Boy Info", align: "left" },
    { id: "contact", title: "Contact", align: "center" },
    // { id: "bikeInfo", title: "Bike Info", align: "center" },
    { id: "approvalStatus", title: "Approval", align: "center" },
    { id: "activityStatus", title: "Status", align: "center" },
    // { id: "performance", title: "Performance", align: "center" },
    { id: "actions", title: "Actions", align: "center" },
  ];

  const displayRows = [
    "id",
    "riderInfo",
    "contact",
    // "bikeInfo",
    "approvalStatus",
    "activityStatus",
    // "performance",
    "actions",
  ];

  // Handlers
  const handleView = (rider) => {
    navigate(`/delivery-boys-details/${rider.id}`, {
      state: { deliveryBoy: rider },
    });
  };

  const handleDelete = (rider) => {
    if (window.confirm(`Are you sure you want to delete ${rider.name}?`)) {
      setDeliveryBoys((prev) => prev.filter((r) => r.id !== rider.id));
    }
  };

  const handleStatusChange = (riderId, newStatus) => {
    setDeliveryBoys((prev) =>
      prev.map((rider) =>
        rider.id === riderId ? { ...rider, status: newStatus } : rider
      )
    );
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }} textAlign={"left"}>
        <Typography variant="h4" sx={{ fontWeight: "700" }}>
          Delivery Boy Management
        </Typography>
        <Typography variant="body1" sx={{ color: "#666", fontSize: "12px" }}>
          View and manage delivery boys for food delivery services.
        </Typography>
      </Box>

      <Paper elevation={1} sx={{ borderRadius: "16px" }}>
        <Stack spacing={2} sx={{ p: 3, borderBottom: "1px solid #E5E7EB" }}>
          <Stack direction="row" justifyContent="space-between" spacing={2} alignItems="center">
            <TextInput
              placeholder="Search delivery boys..."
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
          tableData={deliveryBoys}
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

export default DeliveryBoyManagement;
