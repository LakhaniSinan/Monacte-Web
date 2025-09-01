import { Box, Typography, Paper, Stack, MenuItem } from "@mui/material";
import DynamicTable from "../../../components/dynamicTable";
import { useState } from "react";
import { Search, Download, Filter } from "lucide-react";
import CustomSelect from "../../../components/customSelect";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import { useNavigate } from "react-router-dom";
import license from "../../../assets/licence.jpg";

const VendorsManagement = () => {
  const navigate = useNavigate();
  // Dummy vendor data (restaurants)
  const [vendorsData, setVendorsData] = useState([
    {
      id: 1,
      name: "London Spice Hub",
      owner: "James Smith",
      email: "contact@londonspicehub.co.uk",
      phone: "+44 7700 900123",
      address: "23 Brick Lane, London, UK",
      location: "London, England",
      cuisine: "Indian / Pakistani",
      image:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", // Restaurant front
      licenseImage: license,
      certificateImage: license,
      certificateAuthority: "UK Food Standards Agency",
      isActive: true,
      isApproved: true,
      status: "Active",
      joinedDate: "2024-01-15",
    },
    {
      id: 2,
      name: "Manchester Pizza World",
      owner: "Emily Johnson",
      email: "info@pizzaworldmanchester.co.uk",
      phone: "+44 7711 555678",
      address: "11 Oxford Street, Manchester, UK",
      location: "Manchester, England",
      cuisine: "Italian / Fast Food",
      image:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", // Pizza restaurant
      licenseImage: license,
      certificateImage: license,
      certificateAuthority: "Manchester City Council",
      isActive: false,
      isApproved: true,
      status: "Inactive",
      joinedDate: "2024-02-22",
    },
    {
      id: 3,
      name: "Birmingham Tandoor Express",
      owner: "Mohammed Ali",
      email: "order@tandoorexpress.co.uk",
      phone: "+44 7722 334455",
      address: "45 High Street, Birmingham, UK",
      location: "Birmingham, England",
      cuisine: "Desi / Curry House",
      image:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", // Curry food / restaurant
      licenseImage: license,
      certificateImage: license,
      certificateAuthority: "Birmingham Food Safety",
      isActive: true,
      isApproved: false,
      status: "Pending",
      joinedDate: "2024-03-10",
    },
    {
      id: 4,
      name: "Leeds Biryani House",
      owner: "Sophia Brown",
      email: "hello@biryanihouseleeds.co.uk",
      phone: "+44 7733 221100",
      address: "78 Market Road, Leeds, UK",
      location: "Leeds, England",
      cuisine: "Hyderabadi Biryani",
      image:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", // Biryani dish
      licenseImage: license,
      certificateImage: license,
      certificateAuthority: "Leeds City Council",
      isActive: true,
      isApproved: true,
      status: "Active",
      joinedDate: "2024-04-18",
    },
    {
      id: 5,
      name: "Glasgow Grill Nation",
      owner: "William Harris",
      email: "grill@nationglasgow.co.uk",
      phone: "+44 7744 889900",
      address: "102 Queen Street, Glasgow, UK",
      location: "Glasgow, Scotland",
      cuisine: "Steak / Grill",
      image:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", // Grill / steakhouse
      licenseImage: license,
      certificateImage: license,
      certificateAuthority: "Glasgow Food Hygiene",
      isActive: false,
      isApproved: false,
      status: "Suspended",
      joinedDate: "2024-05-20",
    },
  ]);

  // Table headers
  const tableHeaders = [
    { id: "id", title: "ID", align: "center" },
    { id: "vendorInfo", title: "Vendor Info", align: "left" },
    { id: "cuisine", title: "Cuisine", align: "center" },
    { id: "location", title: "Location", align: "center" },
    { id: "status", title: "Status", align: "center" },
    { id: "joinedDate", title: "Joined Date", align: "center" },
    { id: "actionsVendor", title: "Actions", align: "center" },
    // { id: "orderDetails", title: "Order Details", align: "center" },
  ];

  const displayRows = [
    "id",
    "userInfo",
    "cuisine",
    "location",
    "activityStatus",
    "joinedDate",
    "actionsVendor",
    // "orderDetails",
  ];

  // Action handlers
  const handleView = (vendor) => {
    console.log("View vendor:", vendor);
    navigate(`/vendor-details/${vendor.id}`, { state: { vendor: vendor } });
  };

  const handleDelete = (vendor) => {
    console.log("Delete vendor:", vendor);
  };

  const handleStatusChange = (vendorId, newStatus) => {
    setVendorsData((prev) =>
      prev.map((vendor) =>
        vendor.id === vendorId ? { ...vendor, status: newStatus } : vendor
      )
    );
  };

  const handleSaveVendor = (updatedVendorData) => {
    setVendorsData((prev) =>
      prev.map((vendor) =>
        vendor.id === updatedVendorData.id
          ? { ...vendor, ...updatedVendorData }
          : vendor
      )
    );
  };

  const handleOrderDetails = (vendor) => {
    console.log("Order details:", vendor);
    navigate("/order-details");
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 3 }} textAlign={"left"}>
        <Typography variant="h4" sx={{ fontWeight: "700" }}>
          Vendors Management
        </Typography>
        <Typography variant="body1" sx={{ color: "#666", fontSize: "12px" }}>
          Manage your restaurant partners—view details, track status, and update
          information.
        </Typography>
      </Box>

      {/* Table */}
      <Paper elevation={1} sx={{ borderRadius: "16px" }}>
        <Stack spacing={2} sx={{ p: 3, borderBottom: "1px solid #E5E7EB" }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            spacing={2}
            alignItems="center"
          >
            <TextInput
              placeholder="Search vendors..."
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
                <MenuItem value="Blocked">Blocked</MenuItem>
              </CustomSelect>

              <CustomButton
                btnLabel="Export"
                handlePressBtn={() => console.log("Export vendors")}
                startIcon={<Download size={18} />}
                variant="authbutton"
                width="120px"
                height="36px"
                fullWidth={true}
              />
            </Box>
          </Stack>
        </Stack>

        <DynamicTable
          tableHeader={tableHeaders}
          tableData={vendorsData}
          displayRows={displayRows}
          showPagination={true}
          isLoading={false}
          onDelete={handleDelete}
          onViewClick={handleView}
          showDelete={true}
          onStatusChange={handleStatusChange}
          onOrderDetails={handleOrderDetails}
        />
      </Paper>
    </Box>
  );
};

export default VendorsManagement;
