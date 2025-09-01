import { Box, Typography, Paper, Stack } from "@mui/material";
import DynamicTable from "../../../components/dynamicTable";
import { useState } from "react";
import { Search, Download, Filter } from "lucide-react";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import biryani from "../../../assets/biryani.jpg";
import pizza from "../../../assets/pizza.jpg";
import burger from "../../../assets/burgur.jpg";
import tikka from "../../../assets/tikka.jpg";

const RatingAndReviews = () => {
  // Reviews data - aapka provided data
  const reviewsData = [
    {
      id: 1,
      user: {
        id: 101,
        name: "John Smith",
        avatar: "https://randomuser.me/api/portraits/men/15.jpg",
      },
      product: {
        id: 201,
        name: "Cheese",
        image: biryani,
      },
      rating: 4.5,
      review:
        "The burger was juicy and flavorful. Loved the cheese and the fresh bun.",
      date: "2025-08-20",
    },
    {
      id: 2,
      user: {
        id: 102,
        name: "Emma Johnson",
        avatar: "https://randomuser.me/api/portraits/women/20.jpg",
      },
      product: {
        id: 202,
        name: "Margherita Pizza",
        image: pizza,
      },
      rating: 5,
      review:
        "Absolutely amazing! The crust was perfect and cheese melted beautifully.",
      date: "2025-08-22",
    },
    {
      id: 3,
      user: {
        id: 103,
        name: "Michael Brown",
        avatar: "https://randomuser.me/api/portraits/men/25.jpg",
      },
      product: {
        id: 203,
        name: "Grilled Chicken Salad",
        image: biryani,
      },
      rating: 4,
      review:
        "Healthy and fresh. The chicken was well grilled but needed a bit more seasoning.",
      date: "2025-08-23",
    },
    {
      id: 4,
      user: {
        id: 104,
        name: "Sophia Davis",
        avatar: "https://randomuser.me/api/portraits/women/30.jpg",
      },
      product: {
        id: 204,
        name: "Spaghetti Bolognese",
        image: tikka,
      },
      rating: 3.5,
      review:
        "The pasta was cooked well, but the sauce was slightly bland for my taste.",
      date: "2025-08-25",
    },
    {
      id: 5,
      user: {
        id: 105,
        name: "William Taylor",
        avatar: "https://randomuser.me/api/portraits/men/40.jpg",
      },
      product: {
        id: 205,
        name: "Chocolate Lava Cake",
        image: tikka,
      },
      rating: 5,
      review: "Perfect dessert! The molten chocolate inside was heavenly.",
      date: "2025-08-28",
    },
  ];

  const [reviews, setReviews] = useState(reviewsData);

  // Table headers following foods pattern
  const tableHeaders = [
    { id: "id", title: "ID", align: "center" },
    { id: "reviewInfo", title: "Customer", align: "left" },
    { id: "productInfo", title: "Product", align: "left" },
    { id: "reviewRating", title: "Rating", align: "center" },
    { id: "reviewText", title: "Review", align: "left" },
    { id: "reviewDate", title: "Date", align: "center" },
  ];

  // Display rows following foods pattern
  const displayRows = [
    "id",
    "reviewInfo",
    "productInfo",
    "reviewRating",
    "reviewText",
    "reviewDate",
  ];

  // Action handlers
  const handleView = (review) => {
    console.log("View review:", review);
  };

  const handleDelete = (review) => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      setReviews((prevReviews) =>
        prevReviews.filter((r) => r.id !== review.id)
      );
    }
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
          Reviews & Ratings
        </Typography>
        <Typography variant="body1" color="#6B7280" sx={{ fontSize: "12px" }}>
          Manage customer reviews and ratings for your food items.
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
              placeholder="Search reviews..."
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
                handlePressBtn={() => console.log("Export reviews")}
                startIcon={<Download size={18} />}
                variant="authbutton"
                width="120px"
                height="36px"
                fullWidth={true}
              />
              <CustomButton
                btnLabel="Filter"
                handlePressBtn={() => console.log("Filter reviews")}
                startIcon={<Filter size={18} />}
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
          tableData={reviews}
          displayRows={displayRows}
          showPagination={true}
          isLoading={false}
          onDelete={handleDelete}
          onViewClick={handleView}
          showDelete={true}
        />
      </Paper>
    </Box>
  );
};

export default RatingAndReviews;
