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

const UnderPerformingItems = () => {
  const underPerformingItems = [
    {
      id: 1,
      rank: 1,
      name: "Grilled Fish with lemon sauce",
      price: "$8.2",
      orderPercentage: "12%",
      image: tikkaImg,
      bgColor: "#F44336",
    },
    {
      id: 2,
      rank: 2,
      name: "Vegetable salad with olive oil",
      price: "$3.5",
      orderPercentage: "8%",
      image: burgerImg,
      bgColor: "#E91E63",
    },
    {
      id: 3,
      rank: 3,
      name: "Mushroom soup with herbs",
      price: "$4.7",
      orderPercentage: "6%",
      image: pizzaImg,
      bgColor: "#9C27B0",
    },
    {
      id: 4,
      rank: 4,
      name: "Quinoa bowl with vegetables",
      price: "$6.1",
      orderPercentage: "4%",
      image: biryaniImg,
      bgColor: "#673AB7",
    },
    {
      id: 5,
      rank: 5,
      name: "Steamed broccoli with garlic",
      price: "$2.8",
      orderPercentage: "3%",
      image: tikkaImg,
      bgColor: "#795548",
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
            Under Performing Items
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#8B9DC3",
              fontSize: "0.875rem",
            }}
          >
            items that need attention in your restaurant
          </Typography>
        </Box>

        {/* Menu Items List */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
          {underPerformingItems.map((item) => (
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
                    color: "#fff",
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
                        color: "#F44336",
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

export default UnderPerformingItems;
