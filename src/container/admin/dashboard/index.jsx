import { Box, Typography, Container, Paper } from "@mui/material";
import Grid from "@mui/material/Grid";
import { StatsCard } from "../../../components/cards";
import MonthlyEarningsChart from "../../../components/charts/earningCharts";
import DynamicTable from "../../../components/dynamicTable";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {           
  const navigate = useNavigate();
  const dashboardData = {
    statsCards: [
      {
        id: 1,
        title: "Total Users",
        value: "4,520",
        color: "#2196F3",
        bgColor: "#E3F2FD",
      },
      {
        id: 2,
        title: "Total Restaurants",
        value: "320",
        color: "#4CAF50",
        bgColor: "#E8F5E8",
      },
      {
        id: 3,
        title: "Delivery Boys",
        value: "150",
        color: "#FF9800",
        bgColor: "#FFF3E0",
      },
      {
        id: 4,
        title: "Drivers",
        value: "85",
        color: "#9C27B0",
        bgColor: "#F3E5F5",
      },
      {
        id: 5,
        title: "Total Orders",
        value: "12,890",
        color: "#F44336",
        bgColor: "#FFEBEE",
      },
      {
        id: 6,
        title: "Earnings from Restaurants",
        value: "£ 45,600",
        color: "#00BCD4",
        bgColor: "#E0F2F1",
      },
      {
        id: 7,
        title: "Earnings from Driver Rides",
        value: "£ 28,350",
        color: "#795548",
        bgColor: "#EFEBE9",
      },
      {
        id: 8,
        title: "Total Earnings",
        value: "£ 73,950",
        color: "#607D8B",
        bgColor: "#ECEFF1",
      },
    ],

    // Chart data (Monthly Earnings Example)
    restaurantEarningsChart: [
      { month: "Jan", amount: 3200 },
      { month: "Feb", amount: 4100 },
      { month: "Mar", amount: 3800 },
      { month: "Apr", amount: 4600 },
      { month: "May", amount: 5200 },
      { month: "Jun", amount: 4900 },
      { month: "Jul", amount: 5600 },
      { month: "Aug", amount: 5800 },
      { month: "Sep", amount: 6200 },
      { month: "Oct", amount: 5900 },
      { month: "Nov", amount: 6500 },
      { month: "Dec", amount: 7200 },
    ],

    driverEarningsChart: [
      { month: "Jan", amount: 2100 },
      { month: "Feb", amount: 2500 },
      { month: "Mar", amount: 2300 },
      { month: "Apr", amount: 2800 },
      { month: "May", amount: 3000 },
      { month: "Jun", amount: 2700 },
      { month: "Jul", amount: 2950 },
      { month: "Aug", amount: 3200 },
      { month: "Sep", amount: 3500 },
      { month: "Oct", amount: 3300 },
      { month: "Nov", amount: 3800 },
      { month: "Dec", amount: 4200 },
    ],
  };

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

  const [vendorsData, setVendorsData] = useState([
    {
      id: 1,
      name: "Pizza Palace",
      email: "contact@pizzapalace.com",
      address: "456 Food Street, New York, USA",
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=100&h=100&fit=crop&crop=face",
      status: "Active",
      joinedDate: "2024-01-10",
      category: "Italian",
      rating: 4.5,
    },
    {
      id: 2,
      name: "Burger King",
      email: "info@burgerking.com",
      address: "789 Fast Food Ave, Chicago, USA",
      image:
        "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=100&h=100&fit=crop&crop=face",
      status: "Active",
      joinedDate: "2024-02-15",
      category: "Fast Food",
      rating: 4.2,
    },
    {
      id: 3,
      name: "Sushi Master",
      email: "hello@sushimaster.com",
      address: "321 Asian Blvd, San Francisco, USA",
      image:
        "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=100&h=100&fit=crop&crop=face",
      status: "Pending",
      joinedDate: "2024-03-20",
      category: "Japanese",
      rating: 4.8,
    },
    {
      id: 4,
      name: "Taco Fiesta",
      email: "orders@tacofiesta.com",
      address: "654 Mexican Way, Los Angeles, USA",
      image:
        "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=100&h=100&fit=crop&crop=face",
      status: "Active",
      joinedDate: "2024-04-08",
      category: "Mexican",
      rating: 4.3,
    },
    {
      id: 5,
      name: "Curry House",
      email: "info@curryhouse.com",
      address: "987 Spice Lane, Houston, USA",
      image:
        "https://images.unsplash.com/photo-1563379091339-03246963d4d0?w=100&h=100&fit=crop&crop=face",
      status: "Inactive",
      joinedDate: "2024-05-25",
      category: "Indian",
      rating: 4.6,
    },
  ]);

  const userTableHeaders = [
    { id: "id", title: "ID", align: "center" },
    { id: "userInfo", title: "User Info", align: "left" },
    { id: "activityStatus", title: "Status", align: "center" },
    { id: "joinedDate", title: "Joined At", align: "center" },
  ];

  const vendorTableHeaders = [
    { id: "id", title: "ID", align: "center" },
    { id: "vendorInfo", title: "Vendor Info", align: "left" },
    { id: "activityStatus", title: "Status", align: "center" },
    { id: "joinedDate", title: "Joined At", align: "center" },
  ];

  const userDisplayRows = ["id", "userInfo", "activityStatus", "joinedDate"];

  const vendorDisplayRows = ["id", "userInfo", "activityStatus", "joinedDate"];

  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 3 }}>
        {/* Header */}
        <Typography
          variant="h3"
          sx={{
            mb: 4,
            fontWeight: "bold",
            color: "text.primary",
            background: "linear-gradient(45deg,rgb(136, 2, 18),rgb(255, 0, 0))",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textAlign: "center",
          }}
        >
          Admin Dashboard
        </Typography>

        {/* Stats Cards Grid */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {dashboardData.statsCards.map((card, index) => (
            <Grid item size={{ xs: 12, sm: 6, md: 4 }} key={card.id}>
              <Box
                className="dashboard-card"
                sx={{
                  animationDelay: `${index * 0.1}s`,
                  animationFillMode: "both",
                }}
              >
                <StatsCard
                  title={card.title}
                  value={card.value}
                  color={card.color}
                  bgColor={card.bgColor}
                />
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Charts Section */}
        <Grid container spacing={3}>
          {/* Restaurant Earnings Chart */}
          <Grid item size={{ xs: 12 }}>
            <Paper
              className="dashboard-chart"
              elevation={3}
              sx={{
                p: 3,
                borderRadius: 3,
                background: "white",
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  mb: 3,
                  fontWeight: "bold",
                  textAlign: "center",
                  color: "#000",
                }}
              >
                Restaurant Earnings (Monthly)
              </Typography>
              <Box
                sx={{ bgcolor: "rgba(255,255,255,0.1)", borderRadius: 2, p: 2 }}
              >
                <MonthlyEarningsChart
                  earnings={dashboardData.restaurantEarningsChart}
                />
              </Box>
            </Paper>
          </Grid>

          {/* Driver Earnings Chart */}
          <Grid item size={{ xs: 12 }}>
            <Paper
              className="dashboard-chart"
              elevation={3}
              sx={{
                p: 3,
                borderRadius: 3,
                background: "white",
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  mb: 3,
                  fontWeight: "bold",
                  textAlign: "center",
                  color: "#000",
                  fontWeight: "bold",
                }}
              >
                Driver Rides Earnings (Monthly)
              </Typography>
              <Box
                sx={{ bgcolor: "rgba(255,255,255,0.1)", borderRadius: 2, p: 2 }}
              >
                <MonthlyEarningsChart
                  earnings={dashboardData.driverEarningsChart}
                />
              </Box>
            </Paper>
          </Grid>
        </Grid>

        <Grid container spacing={3} sx={{ mt: 4 }}>
          {/* Recent Users Section */}
          <Grid item size={{ xs: 12, md: 6 }}>
            <Paper elevation={3} sx={{ borderRadius: 2 }}>
              <Box
                display={"flex"}
                justifyContent={"space-between"}
                alignItems={"center"}
                sx={{ p: 2, borderBottom: 1, borderColor: "divider" }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontWeight: "bold", color: "primary.main" }}
                >
                  Recent Users
                </Typography>
                <Typography
                  onClick={() => navigate("/users")}
                  sx={{
                    color: "primary.main",
                    cursor: "pointer",
                    "&:hover": { textDecoration: "underline" },
                    fontWeight: 500,
                  }}
                >
                  View All
                </Typography>
              </Box>

              <Box sx={{ p: 1 }}>
                <DynamicTable
                  tableHeader={userTableHeaders}
                  tableData={usersData}
                  displayRows={userDisplayRows}
                  showPagination={true}
                  isLoading={false}
                />
              </Box>
            </Paper>
          </Grid>

          {/* Recent Vendors Section */}
          <Grid item size={{ xs: 12, md: 6 }}>
            <Paper elevation={3} sx={{ borderRadius: 2 }}>
              <Box
                display={"flex"}
                justifyContent={"space-between"}
                alignItems={"center"}
                sx={{ p: 2, borderBottom: 1, borderColor: "divider" }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontWeight: "bold", color: "primary.main" }}
                >
                  Recent Vendors
                </Typography>
                <Typography
                  onClick={() => navigate("/vendor")}
                  sx={{
                    color: "primary.main",
                    cursor: "pointer",
                    "&:hover": { textDecoration: "underline" },
                    fontWeight: 500,
                  }}
                >
                  View All
                </Typography>
              </Box>

              <Box sx={{ p: 1 }}>
                <DynamicTable
                  tableHeader={vendorTableHeaders}
                  tableData={vendorsData}
                  displayRows={vendorDisplayRows}
                  showPagination={true}
                  isLoading={false}
                />
              </Box>
            </Paper>
          </Grid>
        </Grid>


      </Box>
    </Container>
  );
};

export default Dashboard;
