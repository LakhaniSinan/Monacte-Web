import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Typography,
} from "@mui/material";
import CustomButton from "../../../components/customButton";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Mail,
  MapPin,
  Phone,
  Star,
  MapPinCheck,
  WalletCards,
  User,
  CreditCard,
} from "lucide-react";
import moment from "moment";

const DetailViewDriver = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { driver } = location.state;

  const onApprove = () => {
    console.log("Approve Driver");
  };
  const onReject = () => {
    console.log("Reject Driver");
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
          Back to Drivers
        </Button>
      </Box>

      {/* Main Profile Card */}
      <Box sx={{ maxWidth: 900, mx: "auto" }}>
        <Card
          sx={{
            borderRadius: "20px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Banner */}
          <Box
            sx={{
              height: 180,
              background:
                "linear-gradient(135deg,rgb(0, 150, 136) 0%,rgb(0, 188, 212) 100%)",
              position: "relative",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              p: 2,
            }}
          ></Box>

          {/* Profile Picture */}
          <Box
            sx={{
              position: "absolute",
              top: 90,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 2,
            }}
          >
            <Avatar
              src={driver?.image}
              sx={{
                width: 180,
                height: 180,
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
                {driver?.name}
              </Typography>
              <Typography variant="h6" sx={{ color: "#666", mb: 2 }}>
                Driver | {driver?.status}
              </Typography>

              {/* Status */}
              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  justifyContent: "center",
                  mb: 3,
                }}
              >
                <Chip
                  label={driver?.status}
                  size="small"
                  sx={{
                    backgroundColor:
                      driver?.status === "Active"
                        ? "#4caf50"
                        : driver?.status === "Pending"
                        ? "#ff9800"
                        : "#f44336",
                    color: "#fff",
                    fontWeight: "600",
                  }}
                />
                <Chip
                  label={driver?.isApproved ? "Approved" : "Pending Approval"}
                  size="small"
                  sx={{
                    backgroundColor: driver?.isApproved ? "#4caf50" : "#ff9800",
                    color: "#fff",
                    fontWeight: "600",
                  }}
                />
              </Box>
            </Box>

            {/* About */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="body1"
                sx={{
                  color: "#333",
                  lineHeight: 1.6,
                  textAlign: "center",
                  fontSize: "15px",
                }}
              >
                Professional driver with strong knowledge of city routes,
                excellent customer service, and proven record of safe & timely
                rides. Committed to providing the best ride experience.
              </Typography>
            </Box>

            {/* Contact Information */}
            <Box sx={{ mb: 4 }}>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}
              >
                <Mail size={20} color="#666" />
                <Typography>{driver?.email}</Typography>
              </Box>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}
              >
                <Phone size={20} color="#666" />
                <Typography>{driver?.phone}</Typography>
              </Box>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}
              >
                <Calendar size={20} color="#666" />
                <Typography>
                  Joined on {moment(driver?.joinedDate).format("DD-MM-YYYY")}
                </Typography>
              </Box>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}
              >
                <User size={20} color="#666" />
                <Typography>
                  CNIC: {driver?.cnic} | DOB:{" "}
                  {moment(driver?.dob).format("DD-MM-YYYY")}
                </Typography>
              </Box>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}
              >
                <MapPinCheck size={20} color="#666" />
                <Typography>{driver?.address}</Typography>
              </Box>
            </Box>

            {/* Vehicle & License */}
            <Box
              sx={{
                mb: 4,
                p: 2,
                backgroundColor: "#fafafa",
                borderRadius: "12px",
              }}
            >
              <Typography
                variant="h6"
                sx={{ fontWeight: "600", mb: 2, color: "#333" }}
              >
                Vehicle Information
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                Vehicle No: {driver?.carNumber}
              </Typography>
              <img
                src={driver?.licenseImage}
                alt="License"
                style={{ width: "250px", borderRadius: "8px" }}
              />
            </Box>

            {/* Emergency & Bank Info */}
            {/* <Box
              sx={{
                mb: 4,
                p: 2,
                backgroundColor: "#fafafa",
                borderRadius: "12px",
              }}
            >
              <Typography
                variant="h6"
                sx={{ fontWeight: "600", mb: 2, color: "#333" }}
              >
                Emergency & Bank Details
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                Emergency Contact: {driver?.emergencyContactName} (
                {driver?.emergencyContact})
              </Typography>
              <Typography variant="body1">
                Bank: {driver?.bankName} | A/C: {driver?.bankAccount}
              </Typography>
            </Box> */}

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
                <Box sx={{ display: "flex", justifyContent: "center", mb: 1 }}>
                  <Star size={20} color="#FFD700" />
                  <Typography variant="h6" sx={{ fontWeight: "700", ml: 1 }}>
                    {driver?.rating}/5.0
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: "#666" }}>
                  Rating
                </Typography>
              </Box>

              <Box sx={{ textAlign: "center" }}>
                <Typography variant="h6" sx={{ fontWeight: "700", mb: 1 }}>
                  {driver?.totalDeliveries}
                </Typography>
                <Typography variant="body2" sx={{ color: "#666" }}>
                  Rides Completed
                </Typography>
              </Box>
            </Box>

            {/* Approve / Reject */}
            {!driver?.isApproved && (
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
                  handlePressBtn={() => onApprove(driver?.id)}
                  btnBgColor="#4caf50"
                  btnHoverColor="#45a049"
                  width="120px"
                  height="40px"
                />
                <CustomButton
                  btnLabel="Reject"
                  handlePressBtn={() => onReject(driver?.id)}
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

export default DetailViewDriver;
