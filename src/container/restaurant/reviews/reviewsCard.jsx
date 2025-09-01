import React, { useState } from "react";
import {
  Box,
  Typography,
  Container,
  Grid,
  Paper,
  Card,
  CardContent,
  Avatar,
  Rating,
  IconButton,
  Chip,
  Button,
  Divider,
} from "@mui/material";
import {
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Star as StarIcon,
} from "@mui/icons-material";

const ReviewsManagement = () => {
  const [reviews, setReviews] = useState([
    {
      id: "#C0234",
      customerName: "James Sitepu",
      customerAvatar: "https://randomuser.me/api/portraits/men/1.jpg",
      rating: 4.5,
      reviewText:
        "We recently had dinner with friends at David CC and we all walked away with a great experience. Good food, pleasant environment, personal attention through all the evening. Thanks to the team and we will be back!",
      date: "26/04/2020, 12:42 AM",
      status: "pending", // pending, approved, rejected
    },
    {
      id: "#C0234",
      customerName: "Angela Moss",
      customerAvatar: "https://randomuser.me/api/portraits/women/2.jpg",
      rating: 4.2,
      reviewText:
        "We recently had dinner with friends at David CC and we all walked away with a great experience. Good food, pleasant environment, personal attention through all the evening. Thanks to the team and we will be back!",
      date: "26/04/2020, 12:42 AM",
      status: "approved",
    },
    {
      id: "#C0234",
      customerName: "Daphne Roshan",
      customerAvatar: "https://randomuser.me/api/portraits/women/3.jpg",
      rating: 4.2,
      reviewText:
        "We recently had dinner with friends at David CC and we all walked away with a great experience. Good food, pleasant environment, personal attention through all the evening. Thanks to the team and we will be back!",
      date: "26/04/2020, 12:42 AM",
      status: "rejected",
    },
  ]);

  const handleApproveReview = (reviewId) => {
    setReviews((prevReviews) =>
      prevReviews.map((review) =>
        review.id === reviewId ? { ...review, status: "approved" } : review
      )
    );
  };

  const handleRejectReview = (reviewId) => {
    setReviews((prevReviews) =>
      prevReviews.map((review) =>
        review.id === reviewId ? { ...review, status: "rejected" } : review
      )
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return { color: "#4CAF50", bgcolor: "#E8F5E8" };
      case "rejected":
        return { color: "#f44336", bgcolor: "#ffebee" };
      default:
        return { color: "#ff9800", bgcolor: "#fff3e0" };
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "approved":
        return "Approved";
      case "rejected":
        return "Rejected";
      default:
        return "Pending";
    }
  };

  return (
    <Container maxWidth="xl" >
      <Box sx={{ py: 0 }}>
        {/* Reviews Grid */}
        <Grid container spacing={2}>
          {reviews.map((review, index) => (
            <Grid item size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 2,
                  border: "1px solid #e0e0e0",
                  background:
                    "linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)",
                  transition: "all 0.3s ease",
                  position: "relative",
                  overflow: "hidden",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
                    border: "1px solid #2196F3",
                  },
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "3px",
                    background:
                      review.status === "approved"
                        ? "#4CAF50"
                        : review.status === "rejected"
                        ? "#f44336"
                        : "#ff9800",
                  },
                }}
              >
                {/* Compact Header */}
                <Box sx={{ display: "flex", alignItems: "center", mb: 1.5 }}>
                  <Avatar
                    src={review.customerAvatar}
                    sx={{
                      width: 36,
                      height: 36,
                      mr: 1.5,
                      border: "2px solid #fff",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                    }}
                  />
                  <Box sx={{ flex: 1 }} textAlign="left">
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 600, fontSize: "13px", mb: 0.3 }}
                    >
                      {review.customerName}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: "#666", fontSize: "10px" }}
                    >
                      {review.date.split(",")[0]} • {review.id}
                    </Typography>
                  </Box>

                  {/* Compact Action Buttons */}
                  <Box sx={{ display: "flex", gap: 0.5 }} textAlign="right">
                    {review.status === "pending" ? (
                      <>
                        <IconButton
                          onClick={() => handleApproveReview(review.id)}
                          size="small"
                          sx={{
                            width: 28,
                            height: 28,
                            bgcolor: "#E8F5E8",
                            color: "#4CAF50",
                            "&:hover": {
                              bgcolor: "#4CAF50",
                              color: "white",
                              transform: "scale(1.1)",
                            },
                          }}
                        >
                          <ApproveIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                        <IconButton
                          onClick={() => handleRejectReview(review.id)}
                          size="small"
                          sx={{
                            width: 28,
                            height: 28,
                            bgcolor: "#ffebee",
                            color: "#f44336",
                            "&:hover": {
                              bgcolor: "#f44336",
                              color: "white",
                              transform: "scale(1.1)",
                            },
                          }}
                        >
                          <RejectIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                      </>
                    ) : (
                      <Chip
                        label={getStatusText(review.status)}
                        size="small"
                        sx={{
                          ...getStatusColor(review.status),
                          fontWeight: 600,
                          fontSize: "9px",
                          height: 22,
                          borderRadius: 3,
                        }}
                      />
                    )}
                  </Box>
                </Box>

                {/* Compact Rating */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    mb: 1.5,
                    justifyContent: "left",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      bgcolor: "#fff3e0",
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 20,
                      border: "1px solid #ffcc02",
                    }}
                  >
                    <Rating
                      value={review.rating}
                      precision={0.1}
                      readOnly
                      size="small"
                      sx={{
                        mr: 0.8,
                        "& .MuiRating-icon": { fontSize: "14px" },
                      }}
                    />
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 700,
                        color: "#ff8f00",
                        fontSize: "12px",
                      }}
                    >
                      {review.rating}
                    </Typography>
                  </Box>
                </Box>

                {/* Compact Review Text */}
                <Typography
                  variant="body2"
                  sx={{
                    color: "#555",
                    lineHeight: 1.4,
                    fontSize: "12px",
                    textAlign: "left",
                    fontStyle: "italic",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    "&::before": {
                      content: '"❝"',
                      color: "#ccc",
                      fontSize: "16px",
                    },
                    "&::after": {
                      content: '"❞"',
                      color: "#ccc",
                      fontSize: "16px",
                    },
                  }}
                >
                  {review.reviewText}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

      </Box>
    </Container>
  );
};

export default ReviewsManagement;
