import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Typography,
} from "@mui/material";
import CustomButton from "../../../components/customButton";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Edit,
  Mail,
  MapPin,
  Phone,
  Star,
  Globe,
  Twitter,
  Linkedin,
  MapPinCheck,
  WalletCards,
} from "lucide-react";
import moment from "moment";

const DetailView = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { deliveryBoy } = location.state;

  console.log(deliveryBoy);

  const onApprove = () => {
    console.log("Approve");
  };
  const onReject = () => {
    console.log("Reject");
  };

  return (
    <Box sx={{ p: 3, backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      {/* Header */}
      <Box sx={{ mb: 3, display: "flex", alignItems: "center", gap: 2 }}>
        <Button
          startIcon={<ArrowLeft size={20} />}
          onClick={() => navigate("/delivery-boys")}
          sx={{
            color: "#666",
            "&:hover": { backgroundColor: "#f5f5f5" },
          }}
        >
          Back to List
        </Button>
      </Box>

      {/* Main Profile Card */}
      <Box sx={{ maxWidth: 800, mx: "auto" }}>
        <Card
          sx={{
            borderRadius: "20px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Gradient Banner */}
          <Box
            sx={{
              height: 200,
              background: "linear-gradient(135deg,rgb(228, 178, 0) 0%,rgb(251, 143, 11) 100%)",
              position: "relative",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "flex-end",
              p: 2,
            }}
          >
            {/* Edit Button */}
            {/* <IconButton
              sx={{
                backgroundColor: "rgba(255,255,255,0.2)",
                color: "white",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.3)",
                },
              }}
            >
              <Edit size={20} />
            </IconButton> */}
          </Box>

          {/* Profile Picture */}
          <Box
            sx={{
              position: "absolute",
              top: 80,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 2,
            }}
          >
            <Avatar
              src={deliveryBoy.image}
              sx={{
                width: 200,
                height: 200,
                border: "4px solid white",
                boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
              }}
            />
          </Box>

          {/* Content */}
          <CardContent sx={{ pt: 12, pb: 4, px: 4 }}>
            {/* Name and Title */}
            <Box sx={{ textAlign: "center", mb: 3 }}>
              <Typography variant="h4" sx={{ fontWeight: "700", mb: 1 }}>
                {deliveryBoy.name}
              </Typography>
              <Typography variant="h6" sx={{ color: "#666", mb: 2 }}>
                Delivery Boy | {deliveryBoy.status}
              </Typography>

              {/* Location */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1,
                  mb: 3,
                }}
              >
                <MapPin size={16} color="#666" />
                <Typography variant="body1" sx={{ color: "#666" }}>
                  {deliveryBoy.address}
                </Typography>
              </Box>

              {/* Status Chips */}
              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  justifyContent: "center",
                  mb: 3,
                }}
              >
                <Chip
                  label={deliveryBoy.status}
                  size="small"
                  sx={{
                    backgroundColor:
                      deliveryBoy.status === "Active"
                        ? "#4caf50"
                        : deliveryBoy.status === "Pending"
                        ? "#ff9800"
                        : "#f44336",
                    color: "#fff",
                    fontWeight: "600",
                  }}
                />
                <Chip
                  label={
                    deliveryBoy.isApproved ? "Approved" : "Pending Approval"
                  }
                  size="small"
                  sx={{
                    backgroundColor: deliveryBoy.isApproved
                      ? "#4caf50"
                      : "#ff9800",
                    color: "#fff",
                    fontWeight: "600",
                  }}
                />
              </Box>
            </Box>

            {/* About Section */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="body1"
                sx={{ color: "#333", lineHeight: 1.6, textAlign: "center" }}
              >
                Experienced delivery professional with excellent customer
                service skills and a strong track record of timely deliveries.
                Committed to providing the best delivery experience while
                maintaining high safety standards.
              </Typography>
            </Box>

            {/* Contact Information */}
            <Box sx={{ mb: 4 }}>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}
              >
                <Mail size={20} color="#666" />
                <Typography variant="body1">{deliveryBoy.email}</Typography>
              </Box>

              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}
              >
                <Calendar size={20} color="#666" />
                <Typography variant="body1">
                  Joined on{" "}
                  {moment(deliveryBoy.joinedDate).format("DD-MM-YYYY")}
                </Typography>
              </Box>

              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}
              >
                <Phone size={20} color="#666" />
                <Typography variant="body1">{deliveryBoy.phone}</Typography>
              </Box>

              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}
              >
                <MapPinCheck size={20} color="#666" />
                <Typography variant="body1">{deliveryBoy.address}</Typography>
              </Box>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}
              >
                <WalletCards size={20} color="#666" />
                <img
                  src={deliveryBoy.bikeLicense}
                  alt="License"
                  style={{ width: "200px", height: "120px" }}
                />
              </Box>
            </Box>

            {/* Performance Stats */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-around",
                mb: 4,
                p: 2,
                backgroundColor: "#f8f9fa",
                borderRadius: "12px",
              }}
            >
              <Box sx={{ textAlign: "center" }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1,
                    mb: 1,
                  }}
                >
                  <Star size={20} color="#FFD700" />
                  <Typography variant="h6" sx={{ fontWeight: "700" }}>
                    {deliveryBoy.rating}/5.0
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: "#666" }}>
                  Rating
                </Typography>
              </Box>

              <Box sx={{ textAlign: "center" }}>
                <Typography variant="h6" sx={{ fontWeight: "700", mb: 1 }}>
                  {deliveryBoy.totalDeliveries}
                </Typography>
                <Typography variant="body2" sx={{ color: "#666" }}>
                  Deliveries
                </Typography>
              </Box>

              <Box sx={{ textAlign: "center" }}>
                <Typography variant="h6" sx={{ fontWeight: "700", mb: 1 }}>
                  {deliveryBoy.bikeNumber}
                </Typography>
                <Typography variant="body2" sx={{ color: "#666" }}>
                  Bike No.
                </Typography>
              </Box>
            </Box>

            {/* Action Buttons */}
            {!deliveryBoy.isApproved && (
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  justifyContent: "center",
                  mb: 3,
                }}
              >
                <CustomButton
                  btnLabel="Approve"
                  handlePressBtn={() => onApprove(deliveryBoy.id)}
                  btnBgColor="#4caf50"
                  btnHoverColor="#45a049"
                  width="120px"
                  height="40px"
                />
                <CustomButton
                  btnLabel="Reject"
                  handlePressBtn={() => onReject(deliveryBoy.id)}
                  btnBgColor="#f44336"
                  btnHoverColor="#da190b"
                  width="120px"
                  height="40px"
                />
              </Box>
            )}
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default DetailView;
