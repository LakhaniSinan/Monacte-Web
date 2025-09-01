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
  User,
  CreditCard,
  Award,
} from "lucide-react";
import moment from "moment";

const DetailViewVendor = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { vendor } = location.state; // yahan se vendor ka data milega

  const onApprove = () => {
    console.log("Approve Vendor");
  };
  const onReject = () => {
    console.log("Reject Vendor");
  };

  return (
    <Box sx={{ p: 3, backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      {/* Header */}
      <Box sx={{ mb: 3, display: "flex", alignItems: "center", gap: 2 }}>
        <Button
          startIcon={<ArrowLeft size={20} />}
          onClick={() => navigate("/vendors")}
          sx={{
            color: "#666",
            "&:hover": { backgroundColor: "#f5f5f5" },
          }}
        >
          Back to Vendors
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
                "linear-gradient(135deg,rgb(63,81,181) 0%,rgb(33,150,243) 100%)",
              position: "relative",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              p: 2,
            }}
          ></Box>

          {/* Vendor Logo */}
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
              src={vendor?.image}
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
                {vendor?.name}
              </Typography>
              <Typography variant="h6" sx={{ color: "#666", mb: 2 }}>
                Cuisine: {vendor?.cuisine}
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
                  label={vendor?.status}
                  size="small"
                  sx={{
                    backgroundColor:
                      vendor?.status === "Active"
                        ? "#4caf50"
                        : vendor?.status === "Pending"
                        ? "#ff9800"
                        : "#f44336",
                    color: "#fff",
                    fontWeight: "600",
                  }}
                />
                <Chip
                  label={vendor?.isApproved ? "Approved" : "Pending Approval"}
                  size="small"
                  sx={{
                    backgroundColor: vendor?.isApproved ? "#4caf50" : "#ff9800",
                    color: "#fff",
                    fontWeight: "600",
                  }}
                />
              </Box>
            </Box>

            {/* About Vendor */}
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
                {vendor?.name} is a trusted food vendor specializing in{" "}
                {vendor?.cuisine}. Known for quality, hygiene, and timely
                service across {vendor?.location}.
              </Typography>
            </Box>

            {/* Contact Information */}
            <Box sx={{ mb: 4 }}>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}
              >
                <User size={20} color="#666" />
                <Typography>Owner: {vendor?.owner}</Typography>
              </Box>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}
              >
                <Mail size={20} color="#666" />
                <Typography>{vendor?.email}</Typography>
              </Box>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}
              >
                <Phone size={20} color="#666" />
                <Typography>{vendor?.phone}</Typography>
              </Box>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}
              >
                <Calendar size={20} color="#666" />
                <Typography>
                  Joined on {moment(vendor?.joinedDate).format("DD-MM-YYYY")}
                </Typography>
              </Box>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}
              >
                <MapPinCheck size={20} color="#666" />
                <Typography>{vendor?.address}</Typography>
              </Box>
            </Box>

            {/* License & Certificate */}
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
                License & Certification
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                Authority: {vendor?.certificateAuthority}
              </Typography>
              <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
                <Box>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    License
                  </Typography>
                  <img
                    src={vendor?.licenseImage}
                    alt="License"
                    style={{ width: "200px", borderRadius: "8px" }}
                  />
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    Certificate
                  </Typography>
                  <img
                    src={vendor?.certificateImage}
                    alt="Certificate"
                    style={{ width: "200px", borderRadius: "8px" }}
                  />
                </Box>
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
                <Box sx={{ display: "flex", justifyContent: "center", mb: 1 }}>
                  <Star size={20} color="#FFD700" />
                  <Typography variant="h6" sx={{ fontWeight: "700", ml: 1 }}>
                    {vendor?.rating || 4.5}/5.0
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: "#666" }}>
                  Vendor Rating
                </Typography>
              </Box>

              <Box sx={{ textAlign: "center" }}>
                <Typography variant="h6" sx={{ fontWeight: "700", mb: 1 }}>
                  {vendor?.totalOrders || 1200}
                </Typography>
                <Typography variant="body2" sx={{ color: "#666" }}>
                  Orders Completed
                </Typography>
              </Box>
            </Box>

            {/* Approve / Reject */}
            {!vendor?.isApproved && (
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
                  handlePressBtn={() => onApprove(vendor?.id)}
                  btnBgColor="#4caf50"
                  btnHoverColor="#45a049"
                  width="120px"
                  height="40px"
                />
                <CustomButton
                  btnLabel="Reject"
                  handlePressBtn={() => onReject(vendor?.id)}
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

export default DetailViewVendor;
