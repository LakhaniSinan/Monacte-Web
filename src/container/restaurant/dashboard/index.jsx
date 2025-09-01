import React, { useState } from "react";
import { Box, Typography, Container, Grid, Paper } from "@mui/material";
import { StatsCard } from "../../../components/cards";
import MonthlyEarningsChart from "../../../components/charts/earningCharts";
import DynamicTable from "../../../components/dynamicTable";
import { useNavigate } from "react-router-dom";
import DailyTrendingMenus from "./topSelling";
import UnderPerformingItems from "./underPerfomingItem";

const RestaurantDashboard = () => {
  const navigate = useNavigate();

  const restaurantStats = [
    {
      id: 1,
      title: "Today's Orders",
      value: "45",
      color: "#2196F3",
      bgColor: "#E3F2FD",
    },
    {
      id: 2,
      title: "Total Customers",
      value: "28",
      color: "#4CAF50",
      bgColor: "#E8F5E8",
    },
    {
      id: 3,
      title: "Today's Earnings",
      value: "£ 1,250",
      color: "#FF9800",
      bgColor: "#FFF3E0",
    },
    {
      id: 4,
      title: "Total Reviews",
      value: "4.8 ⭐",
      color: "#9C27B0",
      bgColor: "#F3E5F5",
    },
  ];

  const restaurantEarningsChart = [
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
  ];

  const [recentCustomers, setRecentCustomers] = useState([
    {
      id: 1,
      name: "Olivia Miller",
      email: "olivia.miller@example.com",
      address: "14 Park Avenue, New York, USA",
      image: "https://randomuser.me/api/portraits/women/45.jpg",
      status: "Active",
      joinedDate: "2025-08-25",
    },
    {
      id: 2,
      name: "Ethan Johnson",
      email: "ethan.johnson@example.com",
      address: "22 Market Street, Chicago, USA",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      status: "Inactive",
      joinedDate: "2025-08-24",
    },
    {
      id: 3,
      name: "Sophia Williams",
      email: "sophia.williams@example.com",
      address: "78 Pine Road, San Francisco, USA",
      image: "https://randomuser.me/api/portraits/women/29.jpg",
      status: "Active",
      joinedDate: "2025-08-23",
    },
    {
      id: 4,
      name: "James Anderson",
      email: "james.anderson@example.com",
      address: "34 Maple Ave, Los Angeles, USA",
      image: "https://randomuser.me/api/portraits/men/41.jpg",
      status: "Pending",
      joinedDate: "2025-08-22",
    },
    {
      id: 5,
      name: "Emma Brown",
      email: "emma.brown@example.com",
      address: "56 Oak Blvd, Houston, USA",
      image: "https://randomuser.me/api/portraits/women/55.jpg",
      status: "Active",
      joinedDate: "2025-08-21",
    },
  ]);

  // Recent Orders Data
  const [recentOrders, setRecentOrders] = useState([
    {
      id: 101,
      orderNumber: "ORD-20250825-001",
      customerName: "Olivia Miller",
      vendorName: "Pizza Palace",
      items: [
        { name: "Margherita Pizza", qty: 2, price: 12 },
        { name: "Garlic Bread", qty: 1, price: 5 },
      ],
      totalAmount: 29,
      status: "Delivered",
      orderDate: "2025-08-25",
    },
    {
      id: 102,
      orderNumber: "ORD-20250824-002",
      customerName: "Ethan Johnson",
      vendorName: "Burger King",
      items: [
        { name: "Cheeseburger", qty: 2, price: 8 },
        { name: "French Fries", qty: 1, price: 4 },
      ],
      totalAmount: 20,
      status: "Pending",
      orderDate: "2025-08-24",
    },
    {
      id: 103,
      orderNumber: "ORD-20250823-003",
      customerName: "Sophia Williams",
      vendorName: "Sushi Master",
      items: [
        { name: "California Roll", qty: 3, price: 10 },
        { name: "Miso Soup", qty: 2, price: 4 },
      ],
      totalAmount: 38,
      status: "In Progress",
      orderDate: "2025-08-23",
    },
    {
      id: 104,
      orderNumber: "ORD-20250822-004",
      customerName: "James Anderson",
      vendorName: "Taco Fiesta",
      items: [
        { name: "Beef Tacos", qty: 4, price: 3 },
        { name: "Nachos", qty: 1, price: 6 },
      ],
      totalAmount: 18,
      status: "Delivered",
      orderDate: "2025-08-22",
    },
    {
      id: 105,
      orderNumber: "ORD-20250821-005",
      customerName: "Emma Brown",
      vendorName: "Curry House",
      items: [
        { name: "Butter Chicken", qty: 1, price: 14 },
        { name: "Naan Bread", qty: 3, price: 2 },
      ],
      totalAmount: 20,
      status: "Cancelled",
      orderDate: "2025-08-21",
    },
  ]);

  // Table headers for orders (bilkul admin dashboard ke pattern ke jaise)
  const orderTableHeaders = [
    { id: "id", title: "Order ID", align: "center" },
    { id: "user", title: "Customer", align: "left" },
    { id: "totalAmount", title: "Total Amount", align: "center" },
    { id: "items", title: "Items", align: "center" },
  ];

  // Table headers for customers (admin dashboard ke jaise exact same)
  const customerTableHeaders = [
    { id: "id", title: "ID", align: "center" },
    { id: "userInfo", title: "Customer Info", align: "left" },
    { id: "activityStatus", title: "Status", align: "center" },
    { id: "joinedDate", title: "Joined At", align: "center" },
  ];

  const transformedOrdersData = recentOrders.map((order) => ({
    id: order.id,
    user: {
      name: order.customerName,
      phone: "+1 234 567 8890",
    },
    totalAmount: order.totalAmount,
    items: order.items.length, // Items count for view button
  }));

  const transformedCustomersData = recentCustomers.map((customer) => ({
    id: customer.id,
    name: customer.name,
    email: customer.email,
    address: customer.address,
    image: customer.image,
    status: customer.status === "Active",
    joinedDate: customer.joinedDate,
  }));

  const orderDisplayRows = ["id", "user", , "totalAmount", "items"];

  const customerDisplayRows = [
    "id",
    "userInfo",
    "activityStatus",
    "joinedDate",
  ];

  // Handle view items function
  const handleViewItems = (orderId) => {
    const order = recentOrders.find((o) => o.id === orderId);
    if (order) {
      console.log(`Viewing items for order ${orderId}:`, order.items);
      // Yahan aap modal ya separate page open kar sakte hain
    }
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 3 }}>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {restaurantStats.map((card, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={card.id}>
              <Box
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

          {/* Right Section */}
          {/* <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <DailyTrendingMenus />
          </Grid> */}
        </Grid>

        <Grid container spacing={3} mb={4}>
          <Grid item size={{ xs: 12, lg: 6 }}>
            <DailyTrendingMenus />
          </Grid>
          <Grid item size={{ xs: 12, lg: 6 }}>
            <UnderPerformingItems />
          </Grid>
        </Grid>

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
                  color: "white",
                }}
              >
                Restaurant Earnings (Monthly)
              </Typography>
              <Box
                sx={{ bgcolor: "rgba(255,255,255,0.1)", borderRadius: 2, p: 2 }}
              >
                <MonthlyEarningsChart earnings={restaurantEarningsChart} />
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {/* Recent Orders & Customers Sections */}
        <Grid container spacing={3} sx={{ mt: 4 }}>
          {/* Recent Orders Section */}
          <Grid item size={{ xs: 12, lg: 6 }}>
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
                  Recent Orders
                </Typography>
                <Typography
                  onClick={() => navigate("/orders")}
                  sx={{
                    color: "primary.main",
                    cursor: "pointer",
                    "&:hover": { textDecoration: "underline" },
                    fontWeight: 500,
                  }}
                >
                  View All Orders
                </Typography>
              </Box>

              <Box sx={{ p: 1 }}>
                <DynamicTable
                  tableHeader={orderTableHeaders}
                  tableData={transformedOrdersData}
                  displayRows={orderDisplayRows}
                  showPagination={true}
                  isLoading={false}
                  viewItems={handleViewItems}
                />
              </Box>
            </Paper>
          </Grid>

          {/* Recent Customers Section */}
          <Grid item size={{ xs: 12, lg: 6 }}>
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
                  Recent Customers
                </Typography>
                <Typography
                  onClick={() => navigate("/customers")}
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
                  tableHeader={customerTableHeaders}
                  tableData={transformedCustomersData}
                  displayRows={customerDisplayRows}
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

export default RestaurantDashboard;
