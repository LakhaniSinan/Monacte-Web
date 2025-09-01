import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
} from "@mui/material";
import biryaniImg from "../../../assets/biryani.jpg";
import pizzaImg from "../../../assets/pizza.jpg";
import tikkaImg from "../../../assets/tikka.jpg";
import burgerImg from "../../../assets/burgur.jpg";

const DailyTrendingMenus = () => {
  const trendingItems = [
    {
      id: 1,
      rank: 1,
      name: "Chicken curry special with cucumber",
      price: "$5.6",
      orderPercentage: "89%",
      image: tikkaImg,
      bgColor: "#FF9800",
    },
    {
      id: 2,
      rank: 2,
      name: "Watermelon juice with ice",
      price: "$4.8",
      orderPercentage: "67%",
      image: burgerImg,
      bgColor: "#FF5722",
    },
    {
      id: 3,
      rank: 3,
      name: "Italiano pizza with garlic",
      price: "$12.3",
      orderPercentage: "59%",
      image: pizzaImg,
      bgColor: "#FFC107",
    },
    {
      id: 4,
      rank: 4,
      name: "Tuna soup spinach with himalaya salt",
      price: "$3.6",
      orderPercentage: "49%",
      image: tikkaImg,
      bgColor: "#FF9800",
    },
    {
      id: 5,
      rank: 5,
      name: "Medium Spicy Spaghetti Italiano",
      price: "$4.2",
      orderPercentage: "49%",
      image: biryaniImg,
      bgColor: "#FF9800",
    },
  ];

  return (
    <Card
      sx={{
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        borderRadius: 3,
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: "#2E3A59",
              mb: 0.5,
            }}
          >
            Top Selling Items
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#8B9DC3",
              fontSize: "0.875rem",
            }}
          >
            the most selling items in your restaurant
          </Typography>
        </Box>

        {/* Menu Items List */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
          {trendingItems.map((item) => (
            <Box
              key={item.id}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                position: "relative",
              }}
            >
              {/* Food Image with Rank Badge */}
              <Box sx={{ position: "relative" }}>
                <Avatar
                  src={item.image}
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: 2,
                  }}
                />
                {/* Rank Badge */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: -8,
                    left: "50%",
                    transform: "translateX(-50%)",
                    backgroundColor: item.bgColor,
                    color: "#000",
                    borderRadius: "12px",
                    px: 1,
                    py: 0.5,
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    minWidth: 28,
                    textAlign: "center",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                  }}
                >
                  #{item.rank}
                </Box>
              </Box>

              {/* Item Details */}
              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 500,
                    color: "#2E3A59",
                    fontSize: "0.9rem",
                    lineHeight: 1.3,
                    mb: 0.5,
                    textAlign: "left",
                  }}
                >
                  {item.name}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                      color: "#2E3A59",
                      fontSize: "1rem",
                    }}
                  >
                    {item.price}
                  </Typography>

                  {/* <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#8B9DC3",
                        fontSize: "0.75rem",
                      }}
                    >
                      Order
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        color: "#2E3A59",
                        fontSize: "0.8rem",
                      }}
                    >
                      {item.orderPercentage}
                    </Typography>
                  </Box> */}
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default DailyTrendingMenus;
