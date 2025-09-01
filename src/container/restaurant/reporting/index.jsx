import React, { useState } from "react";
import { Box, Typography, Container, Grid, Paper } from "@mui/material";
import { StatsCard } from "../../../components/cards";
import RestaurantEarningsChart from "../../../components/charts/RestaurantEarningsChart";
import DailyTrendingMenus from "../dashboard/topSelling";
import UnderPerformingItems from "../dashboard/underPerfomingItem";
import ReviewsManagement from "../reviews/reviewsCard";
const RestaurantReporting = () => {
  // Analytics Stats Data
  const analyticsStats = [
    {
      id: 1,
      title: "Total Revenue",
      value: "£ 58,420",
      color: "#27ae60",
      bgColor: "#d5f4e6",
      trend: "+12.5%",
      trendType: "positive",
    },
    {
      id: 2,
      title: "Total Orders",
      value: "1,845",
      color: "#3498db",
      bgColor: "#ebf3fd",
      trend: "+8.3%",
      trendType: "positive",
    },
    {
      id: 3,
      title: "Avg Order Value",
      value: "£ 31.68",
      color: "#f39c12",
      bgColor: "#fef9e7",
      trend: "+4.2%",
      trendType: "positive",
    },
    {
      id: 4,
      title: "Commission Earned",
      value: "£ 8,763",
      color: "#e74c3c",
      bgColor: "#fdedec",
      trend: "+15.1%",
      trendType: "positive",
    },
    {
      id: 5,
      title: "Customer Rating",
      value: "4.7 ⭐",
      color: "#9b59b6",
      bgColor: "#f4ecf7",
      trend: "+0.3",
      trendType: "positive",
    },
    {
      id: 6,
      title: "Return Customers",
      value: "67%",
      color: "#1abc9c",
      bgColor: "#d0ece7",
      trend: "+5.8%",
      trendType: "positive",
    },
  ];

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
            background: "linear-gradient(45deg, #e74c3c, #f39c12)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textAlign: "center",
          }}
        >
          Analytics & Reporting Dashboard
        </Typography>

        {/* Stats Cards Grid */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {analyticsStats.map((card, index) => (
            <Grid item size={{ xs: 12, sm: 6, md: 4, lg: 4 }} key={card.id}>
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
        </Grid>

        {/* Restaurant Earnings Chart */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item size={{ xs: 12, lg: 12 }}>
            <RestaurantEarningsChart />
          </Grid>
        </Grid>

        <Grid container spacing={3} mb={4}>
          <Grid item size={{ xs: 12, lg: 6 }}>
            <DailyTrendingMenus />
          </Grid>
          <Grid item size={{ xs: 12, lg: 6 }}>
            <UnderPerformingItems />
          </Grid>
        </Grid>

        <Paper
          elevation={1}
          sx={{ borderRadius: "16px", p: 4 }}
          display="flex"
          justifyContent="center"
          alignItems="center"
          overflow="auto"
        >
          <ReviewsManagement />
        </Paper>
      </Box>
    </Container>
  );
};

export default RestaurantReporting;
