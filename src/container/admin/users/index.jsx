import { Box, Typography, Paper, Stack, Menu, MenuItem } from "@mui/material";
import DynamicTable from "../../../components/dynamicTable";
import EditUserDialog from "./editUserDialog";
import { useState } from "react";
import { Search, Download, Filter } from "lucide-react";
import CustomSelect from "../../../components/customSelect";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import { useNavigate } from "react-router-dom";

const UsersManagement = () => {
  const navigate = useNavigate();
  // State for edit dialog
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Simple dummy data for 5 users
  const [usersData, setUsersData] = useState([
    {
      id: 1,
      name: "John Smith",
      email: "john.smith@example.com",
      address: "123 Main St, New York, USA",
      image: "https://randomuser.me/api/portraits/men/10.jpg",
      status: "Active",
      joinedDate: "2024-01-15",
    },
    {
      id: 2,
      name: "Emily Johnson",
      email: "emily.johnson@example.com",
      address: "45 Market Rd, Chicago, USA",
      image: "https://randomuser.me/api/portraits/women/20.jpg",
      status: "Inactive",
      joinedDate: "2024-02-20",
    },
    {
      id: 3,
      name: "Michael Brown",
      email: "michael.brown@example.com",
      address: "78 Pine St, San Francisco, USA",
      image: "https://randomuser.me/api/portraits/men/30.jpg",
      status: "Active",
      joinedDate: "2024-03-10",
    },
    {
      id: 4,
      name: "Sophia Davis",
      email: "sophia.davis@example.com",
      address: "22 Oak Ave, Los Angeles, USA",
      image: "https://randomuser.me/api/portraits/women/40.jpg",
      status: "Pending",
      joinedDate: "2024-04-05",
    },
    {
      id: 5,
      name: "James Wilson",
      email: "james.wilson@example.com",
      address: "56 Maple Blvd, Houston, USA",
      image: "https://randomuser.me/api/portraits/men/50.jpg",
      status: "Active",
      joinedDate: "2024-05-12",
    },
  ]);

  // Updated table headers for new structure
  const tableHeaders = [
    { id: "id", title: "ID", align: "center" },
    { id: "userInfo", title: "User Info", align: "left" },
    { id: "address", title: "Address", align: "center" },
    { id: "activityStatus", title: "Status", align: "center" },
    { id: "joinedDate", title: "Joined Date", align: "center" },
    { id: "actionsVendor", title: "Actions", align: "center" },
  ];

  // Updated columns to display
  const displayRows = [
    "id",
    "userInfo",
    "address",
    "activityStatus",
    "joinedDate",
    "actionsVendor",
  ];

  // Action handlers
  const handleView = (user) => {
    console.log("View user:", user);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setEditDialogOpen(true);
  };

  const handleDelete = (user) => {
    console.log("Delete user:", user);
  };

  // Status change handler
  const handleStatusChange = (userId, newStatus) => {
    setUsersData((prevData) =>
      prevData.map((user) =>
        user.id === userId ? { ...user, status: newStatus } : user
      )
    );
    console.log(`User ${userId} status changed to: ${newStatus}`);
  };

  // Handle save user changes
  const handleSaveUser = (updatedUserData) => {
    setUsersData((prevData) =>
      prevData.map((user) =>
        user.id === updatedUserData.id ? { ...user, ...updatedUserData } : user
      )
    );
    console.log("User updated:", updatedUserData);
  };

  const handleOrderDetails = (user) => {
    console.log("Order details:", user);
    navigate("/user-order-details");
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Simple Header */}
      <Box sx={{ mb: 3 }} textAlign={"left"}>
        <Typography variant="h4" sx={{ fontWeight: "700" }}>
          Users Management
        </Typography>
        <Typography variant="body1" sx={{ color: "#666", fontSize: "12px" }}>
          Manage user accounts with ease—view, edit, and control access
          seamlessly.
        </Typography>
      </Box>

      {/* Simple Table */}
      <Paper elevation={1} sx={{ borderRadius: "16px" }}>
        <Stack spacing={2} sx={{ p: 3, borderBottom: "1px solid #E5E7EB" }}>
          {/* Simple Row Layout */}
          <Stack direction="row" justifyContent="space-between" spacing={2} alignItems="center">
            {/* Search Input */}
            <TextInput
              placeholder="Search users..."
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
              {/* Status Filter */}
              <CustomSelect
                placeholder="Filter by status"
                onChange={(e) => console.log("Status filter:", e.target.value)}
                icon={<Filter size={18} color="#6B7280" />}
              >
                <MenuItem value="">All Status</MenuItem>
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Blocked">Blocked</MenuItem>
              </CustomSelect>

              {/* Export Button */}
              <CustomButton
                btnLabel="Export"
                handlePressBtn={() => console.log("Export button clicked")}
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
          tableData={usersData}
          displayRows={displayRows}
          showPagination={true}
          isLoading={false}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onViewClick={handleView}
          onOrderDetails={handleOrderDetails}
          showDelete={true}
          onStatusChange={handleStatusChange}
        />
      </Paper>

      {/* Edit User Dialog */}
      <EditUserDialog
        open={editDialogOpen}
        onClose={() => {
          setEditDialogOpen(false);
          setSelectedUser(null);
        }}
        user={selectedUser}
        onSave={handleSaveUser}
      />
    </Box>
  );
};

export default UsersManagement;
