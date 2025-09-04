import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
  IconButton,
  Avatar,
  Chip,
  MenuItem,
} from "@mui/material";
import React, { useState } from "react";
import {
  Edit,
  Trash2,
  Mail,
  Calendar,
  MapPin,
  Phone,
  Car,
  Star,
  Eye,
  Building,
  User,
} from "lucide-react";
import CustomSwitch from "../switch/index.jsx";
import CustomButton from "../customButton/index.jsx";
import CustomSelect from "../customSelect/index.jsx";

const tableStyle = {
  "&.MuiTableContainer-root": {
    backgroundColor: "#fff",
    borderRadius: "0px",
    boxShadow: "0 6px 24px rgba(0,0,0,0.08)",
    overflow: "auto",
  },
  "& .MuiTableHead-root": {
    background: "linear-gradient(135deg,#BE1E2D 0%,#BE1E2D 100%)",
  },
  "& .MuiTableCell-root": {
    borderBottom: "1px solid #f0f0f0",
    padding: "14px 18px",
    textAlign: "center",
  },
  "& .MuiTablePagination-toolbar": {
    minHeight: "60px",
    backgroundColor: "#fafafa",
    borderTop: "1px solid #eee",
  },
};

export default function PaginatedTable({
  tableWidth,
  tableHeader,
  tableData,
  displayRows,
  isLoading,
  onEdit,
  onDelete,
  onViewClick,
  showPagination = true,
  showDelete = true,
  onStatusChange,
  onOrderDetails,
  viewItems,
  onMapClick,
}) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleStatusChange = (rowOrId, newStatus) => {
    if (onStatusChange) onStatusChange(rowOrId, newStatus);
  };

  const renderCell = (row, val, index) => {
    switch (val) {
      case "id":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 36,
                height: 36,
                borderRadius: "50%",
                backgroundColor: "#e3f2fd",
                color: "#1976d2",
                fontWeight: "600",
              }}
            >
          {index + 1}
            </Box>
          </TableCell>
        );

      case "riderInfo":
        return (
          <TableCell>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Avatar
                src={row.image}
                sx={{
                  width: 35,
                  height: 35,
                  bgcolor: getAvatarColor(row.name || ""),
                  fontSize: "16px",
                  fontWeight: "bold",
                  boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                }}
              ></Avatar>
              <Box textAlign={"left"}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "600", color: "#222", fontSize: "13px" }}
                >
                  {row.name || "N/A"}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <User size={14} color="#888" />
                  <Typography
                    variant="caption"
                    sx={{ color: "#666", fontSize: "11px" }}
                  >
                    {row.email || "N/A"}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </TableCell>
        );

      case "driverInfo":
        return (
          <TableCell>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Avatar
                src={row.image}
                sx={{
                  width: 35,
                  height: 35,
                  bgcolor: getAvatarColor(row.name || ""),
                  fontSize: "16px",
                  fontWeight: "bold",
                  boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                }}
              ></Avatar>
              <Box textAlign={"left"}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "600", color: "#222", fontSize: "13px" }}
                >
                  {row.name || "N/A"}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <User size={14} color="#888" />
                  <Typography
                    variant="caption"
                    sx={{ color: "#666", fontSize: "11px" }}
                  >
                    {row.email || "N/A"}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </TableCell>
        );

      case "isAvailable":
        return (
          <TableCell>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography variant="body2" sx={{ color: "#444" }}>
                {row.isAvailable ? "Available" : "Not Available"}
              </Typography>
            </Box>
          </TableCell>
        );

      case "contact":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
                alignItems: "center",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Phone size={16} color="#666" />
                <Typography
                  variant="body2"
                  sx={{ color: "#444", fontSize: "12px" }}
                >
                  {row.phone || "N/A"}
                </Typography>
              </Box>
              {/* <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <MapPin size={16} color="#666" />
                <Typography variant="body2" sx={{ color: "#666", fontSize: "11px" }}>
                  {row.city || "N/A"}
                </Typography>
              </Box> */}
            </Box>
          </TableCell>
        );

      case "vehicle":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
                alignItems: "center",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Car size={16} color="#666" />
                <Typography
                  variant="body2"
                  sx={{ color: "#444", fontSize: "12px" }}
                >
                  {row.vehicleType || "N/A"}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "#666", fontSize: "11px", fontWeight: "500" }}
                >
                  {row.vehicleNumber || "N/A"}
                </Typography>
              </Box>
            </Box>
          </TableCell>
        );

      case "bikeInfo":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
                alignItems: "center",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Car size={16} color="#666" />
                <Typography
                  variant="body2"
                  sx={{ color: "#444", fontSize: "12px", fontWeight: "600" }}
                >
                  {row.bikeNumber || "N/A"}
                </Typography>
              </Box>
              <Typography
                variant="body2"
                sx={{ color: "#666", fontSize: "10px" }}
              >
                License: {row.bikeLicense ? "✓" : "✗"}
              </Typography>
            </Box>
          </TableCell>
        );

      case "approvalStatus":
        return (
          <TableCell>
            <CustomSwitch
              checked={row.isApproved}
              onChange={(e) => handleStatusChange(row.id, e.target.checked)}
            />
          </TableCell>
        );

      case "activityStatus":
        return (
          <TableCell>
            <CustomSwitch
              checked={row.status === "Active" || row.status === "active" || row.isActive}
              onChange={(e) => handleStatusChange(row, e.target.checked ? "Active" : "Inactive")}
            />
          </TableCell>
        );

      case "status":
        return (
          <TableCell>
            <Chip
              label={row.status}
              sx={{
                backgroundColor: getStatusColor(row.status),
                color: "#fff",
                fontWeight: "600",
                fontSize: "11px",
                height: "28px",
                "& .MuiChip-label": {
                  px: 2,
                },
              }}
            />
          </TableCell>
        );

      case "performance":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
                alignItems: "center",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <Star size={14} color="#FFD700" />
                <Typography
                  variant="body2"
                  sx={{ color: "#444", fontSize: "12px", fontWeight: "600" }}
                >
                  {row.rating || 0}
                </Typography>
              </Box>
              <Typography
                variant="body2"
                sx={{ color: "#666", fontSize: "11px" }}
              >
                {row.totalTrips || row.totalDeliveries || 0}{" "}
                {row.totalTrips ? "trips" : "deliveries"}
              </Typography>
            </Box>
          </TableCell>
        );

      case "userInfo":
        return (
          <TableCell>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Avatar
                src={row.image}
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: getAvatarColor(row.userInfo?.name || row.name || ""),
                  fontSize: "16px",
                  fontWeight: "bold",
                  boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                }}
              >
                {getInitials(row.userInfo?.name || row.name)}
              </Avatar>
              <Box textAlign={"left"}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "600", color: "#222", fontSize: "13px" }}
                >
                  {row.userInfo?.name || row.name || "N/A"}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Mail size={14} color="#888" />
                  <Typography variant="caption" sx={{ color: "#666" }}>
                    {row.userInfo?.email || row.email || "N/A"}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </TableCell>
        );

      case "address":
        return (
          <TableCell>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <MapPin size={16} color="#666" />
              <Typography variant="body2" sx={{ color: "#444" }}>
                {row.address}
              </Typography>
            </Box>
          </TableCell>
        );

      case "joinedDate":
        return (
          <TableCell>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Calendar size={16} color="#666" />
              <Typography
                variant="body2"
                sx={{ color: "#444", fontWeight: 500 }}
              >
                {formatDate(row.joinedDate)}
              </Typography>
            </Box>
          </TableCell>
        );

      case "orderDetails":
        return (
          <TableCell>
            <CustomButton
              btnLabel="Order Details"
              handlePressBtn={() => onOrderDetails(row)}
              variant="authbutton"
              btnTextSize="12px"
            />
          </TableCell>
        );

      case "user":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                width: "170px",
              }}
            >
              <Avatar
                sx={{
                  width: 35,
                  height: 35,
                  bgcolor: getAvatarColor(row.user?.name || ""),
                  fontSize: "14px",
                  fontWeight: "bold",
                  boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                }}
              >
                {getInitials(row.user?.name)}
              </Avatar>
              <Box textAlign={"left"}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "600", color: "#222", fontSize: "13px" }}
                >
                  {row.user?.name || "N/A"}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Phone size={12} color="#888" />
                  <Typography
                    variant="caption"
                    sx={{ color: "#666", fontSize: "11px" }}
                  >
                    {row.user?.phone || "N/A"}
                  </Typography>
                </Box>
                {row.user?.address && (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <MapPin size={12} color="#888" />
                    <Typography
                      variant="caption"
                      sx={{ color: "#666", fontSize: "10px" }}
                    >
                      {row.user?.address?.substring(0, 30) + "..." || "N/A"}
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>
          </TableCell>
        );

      case "restaurant":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                width: "170px",
              }}
            >
              <Avatar
                sx={{
                  width: 35,
                  height: 35,
                  bgcolor: "#ff9800",
                  fontSize: "14px",
                  fontWeight: "bold",
                  boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                }}
              >
                <Building size={18} color="#fff" />
              </Avatar>
              <Box textAlign={"left"}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "600", color: "#222", fontSize: "13px" }}
                >
                  {row.restaurant?.name || "N/A"}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <MapPin size={12} color="#888" />
                  <Typography
                    variant="caption"
                    sx={{ color: "#666", fontSize: "10px" }}
                  >
                    {row.restaurant?.address?.substring(0, 30) + "..." || "N/A"}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </TableCell>
        );

      case "rider":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                width: "170px",
              }}
            >
              <Avatar
                sx={{
                  width: 35,
                  height: 35,
                  bgcolor: "#4caf50",
                  fontSize: "14px",
                  fontWeight: "bold",
                  boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                }}
              >
                {getInitials(row.rider?.name)}
              </Avatar>
              <Box textAlign={"left"}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "600", color: "#222", fontSize: "13px" }}
                >
                  {row.rider?.name || "N/A"}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Phone size={12} color="#888" />
                  <Typography
                    variant="caption"
                    sx={{ color: "#666", fontSize: "11px" }}
                  >
                    {row.rider?.phone || "N/A"}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Car size={12} color="#888" />
                  <Typography
                    variant="caption"
                    sx={{ color: "#666", fontSize: "10px" }}
                  >
                    {row.rider?.vehicle || "N/A"}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </TableCell>
        );

      case "driver":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                width: "170px",
              }}
            >
              <Avatar
                sx={{
                  width: 35,
                  height: 35,
                  bgcolor: "#4caf50",
                  fontSize: "14px",
                  fontWeight: "bold",
                  boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                }}
              >
                {getInitials(row.driver?.name)}
              </Avatar>
              <Box textAlign={"left"}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "600", color: "#222", fontSize: "13px" }}
                >
                  {row.driver?.name || "N/A"}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Phone size={12} color="#888" />
                  <Typography
                    variant="caption"
                    sx={{ color: "#666", fontSize: "11px" }}
                  >
                    {row.driver?.phone || "N/A"}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Car size={12} color="#888" />
                  <Typography
                    variant="caption"
                    sx={{ color: "#666", fontSize: "10px" }}
                  >
                    {row.driver?.car || "N/A"}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </TableCell>
        );

      case "pickup":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                width: "180px",
              }}
            >
              <MapPin size={14} color="#4CAF50" />
              <Typography
                variant="body2"
                sx={{ color: "#444", fontSize: "12px", fontWeight: "500" }}
              >
                {row.pickup?.address?.substring(0, 40) + "..." || "N/A"}
              </Typography>
            </Box>
          </TableCell>
        );

      case "dropoff":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                width: "180px",
              }}
            >
              <MapPin size={14} color="#FF5722" />
              <Typography
                variant="body2"
                sx={{ color: "#444", fontSize: "12px", fontWeight: "500" }}
              >
                {row.dropoff?.address?.substring(0, 40) + "..." || "N/A"}
              </Typography>
            </Box>
          </TableCell>
        );

      case "tripId":
        return (
          <TableCell>
            <Typography
              fontSize="13px"
              sx={{ color: "#1976d2", fontWeight: "600" }}
            >
              {row.tripId}
            </Typography>
          </TableCell>
        );

      case "distanceKm":
        return (
          <TableCell>
            <Typography
              fontSize="13px"
              sx={{ color: "#4CAF50", fontWeight: "600" }}
            >
              {row.distanceKm} km
            </Typography>
          </TableCell>
        );

      case "durationMin":
        return (
          <TableCell>
            <Typography
              fontSize="13px"
              sx={{ color: "#FF9800", fontWeight: "600" }}
            >
              {row.durationMin} min
            </Typography>
          </TableCell>
        );

      case "price":
        return (
          <TableCell align="center">
            <Box>
              <Typography
                fontSize="14px"
                sx={{ color: "#BE1E2D", fontWeight: "700" }}
              >
                Rs. {row.price}
              </Typography>
              {row.discount > 0 && (
                <Typography
                  variant="caption"
                  sx={{
                    color: "#f44336",
                    fontSize: "11px",
                    fontWeight: "500",
                  }}
                >
                  {row.discount}% OFF
                </Typography>
              )}
            </Box>
          </TableCell>
        );

      case "paymentMethod":
        return (
          <TableCell>
            <Chip
              label={row.paymentMethod}
              sx={{
                backgroundColor:
                  row.paymentMethod === "Card" ? "#4caf50" : "#ff9800",
                color: "#fff",
                fontWeight: "600",
                fontSize: "11px",
                height: "24px",
                "& .MuiChip-label": {
                  px: 1.5,
                },
              }}
            />
          </TableCell>
        );

      case "createdAt":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                width: "130px",
              }}
            >
              <Calendar size={16} color="#666" />
              <Typography
                variant="body2"
                sx={{ color: "#444", fontWeight: 500, fontSize: "12px" }}
              >
                {formatDate(row.createdAt)}
              </Typography>
            </Box>
          </TableCell>
        );

      case "items":
        return (
          <TableCell>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <CustomButton
                btnLabel="View items"
                handlePressBtn={() => viewItems(row.id)}
                variant="authbutton"
                btnTextSize="12px"
                fullWidth={true}
                width={100}
              />
            </Box>
          </TableCell>
        );

      case "deliveryCharge":
        return (
          <TableCell>
            <Typography
              fontSize="13px"
              sx={{ color: "#ff9800", fontWeight: "600" }}
            >
              ${row.deliveryCharge}
            </Typography>
          </TableCell>
        );

      case "totalAmount":
        return (
          <TableCell>
            <Typography
              fontSize="14px"
              sx={{ color: "#1976d2", fontWeight: "700" }}
            >
              ${row.totalAmount}
            </Typography>
          </TableCell>
        );

      case "orderDate":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                width: "110px",
              }}
            >
              <Calendar size={16} color="#666" />
              <Typography
                variant="body2"
                sx={{ color: "#444", fontWeight: 500, fontSize: "12px" }}
              >
                {formatDate(row.orderDate)}
              </Typography>
            </Box>
          </TableCell>
        );

      case "actionsMap":
        return (
          <TableCell>
            <CustomButton
              btnLabel="View Ride location"
              handlePressBtn={() => onMapClick(row)}
              variant="authbutton"
              btnTextSize="12px"
              startIcon={<MapPin size={18} />}
              fullWidth={true}
              width={180}
            />
          </TableCell>
        );
      case "actionsTripMap":
        return (
          <TableCell>
            <CustomButton
              btnLabel="View trip"
              handlePressBtn={() => onMapClick(row)}
              variant="authbutton"
              btnTextSize="12px"
              startIcon={<MapPin size={18} />}
              fullWidth={true}
              width={180}
            />
          </TableCell>
        );

      case "actions":
        return (
          <TableCell align="center">
            <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
              {onViewClick && (
                <IconButton
                  size="small"
                  onClick={() => onViewClick(row)}
                  sx={{
                    bgcolor: "#e3f2fd",
                    color: "#1976d2",
                    width: 38,
                    height: 38,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      bgcolor: "#1976d2",
                      color: "#fff",
                      transform: "scale(1.1)",
                      boxShadow: "0 4px 12px rgba(25,118,210,0.4)",
                    },
                  }}
                >
                  <Eye size={18} />
                </IconButton>
              )}

              {onEdit && (
                <IconButton
                  size="small"
                  onClick={() => onEdit(row)}
                  sx={{
                    bgcolor: "#fff3e0",
                    color: "#f57c00",
                    width: 38,
                    height: 38,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      bgcolor: "#f57c00",
                      color: "#fff",
                      transform: "scale(1.1)",
                      boxShadow: "0 4px 12px rgba(245,124,0,0.4)",
                    },
                  }}
                >
                  <Edit size={18} />
                </IconButton>
              )}

              {showDelete && onDelete && (
                <IconButton
                  size="small"
                  onClick={() => onDelete(row)}
                  sx={{
                    bgcolor: "#ffebee",
                    color: "#d32f2f",
                    width: 38,
                    height: 38,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      bgcolor: "#d32f2f",
                      color: "#fff",
                      transform: "scale(1.1)",
                      boxShadow: "0 4px 12px rgba(211,47,47,0.4)",
                    },
                  }}
                >
                  <Trash2 size={18} />
                </IconButton>
              )}
            </Box>
          </TableCell>
        );

      case "actionsVendor":
        return (
          <TableCell align="center">
            <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
              {onViewClick && (
                <IconButton
                  size="small"
                  onClick={() => onViewClick(row)}
                  sx={{
                    bgcolor: "#e3f2fd",
                    color: "#1976d2",
                    width: 38,
                    height: 38,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      bgcolor: "#1976d2",
                      color: "#fff",
                      transform: "scale(1.1)",
                      boxShadow: "0 4px 12px rgba(25,118,210,0.4)",
                    },
                  }}
                >
                  <Eye size={18} />
                </IconButton>
              )}

              {showDelete && onDelete && (
                <IconButton
                  size="small"
                  onClick={() => onDelete(row)}
                  sx={{
                    bgcolor: "#ffebee",
                    color: "#d32f2f",
                    width: 38,
                    height: 38,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      bgcolor: "#d32f2f",
                      color: "#fff",
                      transform: "scale(1.1)",
                      boxShadow: "0 4px 12px rgba(211,47,47,0.4)",
                    },
                  }}
                >
                  <Trash2 size={18} />
                </IconButton>
              )}

              <CustomButton
                btnLabel="Orders"
                handlePressBtn={() => onOrderDetails(row)}
                variant="authbutton"
                btnTextSize="12px"
                fullWidth={true}
                width={100}
              />
            </Box>
          </TableCell>
        );

      case "actionsLoan":
        return (
          <TableCell align="center">
            <CustomButton
              btnLabel="View details"
              handlePressBtn={() => onViewClick(row)}
              btnTextColor="#fff"
              btnBgColor="#1976d2"
              btnHoverColor="#1258a0"
              btnTextSize="12px"
              btnTextTransform="capitalize"
              btnTextWeight="500"
              borderRadius="20px"
              btnWidth="120px"
              btnHeight="34px"
            />
          </TableCell>
        );

      case "vehicleInfo":
        return (
          <TableCell>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Avatar
                src={row.image}
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: "#f5f5f5",
                  border: "2px solid #e0e0e0",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                <Car size={20} color="#666" />
              </Avatar>
              <Box textAlign={"left"}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "600", color: "#222", fontSize: "14px" }}
                >
                  {row.name || "N/A"}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "#666", fontSize: "12px" }}
                >
                  {row.description || "No description"}
                </Typography>
              </Box>
            </Box>
          </TableCell>
        );

      case "fareDetails":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
                alignItems: "center",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography
                  variant="body2"
                  sx={{ color: "#444", fontSize: "13px", fontWeight: "600" }}
                >
                  Base: PKR {row.baseFare}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography
                  variant="body2"
                  sx={{ color: "#666", fontSize: "12px" }}
                >
                  Per KM: PKR {row.perKilometer}
                </Typography>
              </Box>
            </Box>
          </TableCell>
        );

      case "promoInfo":
        return (
          <TableCell>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box textAlign={"left"}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "700", color: "#222", fontSize: "14px" }}
                >
                  {row.code || "N/A"}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "#666", fontSize: "11px" }}
                >
                  {row.code ? `Code: ${row.code}` : "No code"}
                </Typography>
              </Box>
            </Box>
          </TableCell>
        );

      case "discountDetails":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
                alignItems: "center",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Chip
                  label={row.discountType === "percentage" ? "%" : "$"}
                  size="small"
                  sx={{
                    bgcolor: row.discountType === "percentage" ? "#e3f2fd" : "#f3e5f5",
                    color: row.discountType === "percentage" ? "#1976d2" : "#7b1fa2",
                    fontWeight: "600",
                    fontSize: "10px",
                    height: "20px",
                  }}
                />
                <Typography
                  variant="body2"
                  sx={{ color: "#444", fontSize: "13px", fontWeight: "600" }}
                >
                  {row.discountValue}
                  {row.discountType === "percentage" ? "%" : " $"}
                </Typography>
              </Box>
              {row.maxDiscount && (
                <Typography
                  variant="caption"
                  sx={{ color: "#666", fontSize: "11px" }}
                >
                  Max: $ {row.maxDiscount}
                </Typography>
              )}
            </Box>
          </TableCell>
        );

      case "usageStats":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
                alignItems: "center",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography
                  variant="body2"
                  sx={{ color: "#444", fontSize: "13px", fontWeight: "600" }}
                >
                  {row.usedCount || 0} / {row.usageLimit || 0}
                </Typography>
              </Box>
              <Box
                sx={{
                  width: "60px",
                  height: "4px",
                  bgcolor: "#f0f0f0",
                  borderRadius: "2px",
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    width: `${Math.min((row.usedCount / row.usageLimit) * 100, 100)}%`,
                    height: "100%",
                    bgcolor: row.usedCount >= row.usageLimit ? "#f44336" : "#4caf50",
                    transition: "width 0.3s ease",
                  }}
                />
              </Box>
            </Box>
          </TableCell>
        );

      case "expiryDate":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
                alignItems: "center",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Calendar size={14} color="#666" />
                <Typography
                  variant="body2"
                  sx={{ color: "#444", fontSize: "12px", fontWeight: "500" }}
                >
                  {row.expiryDate ? new Date(row.expiryDate).toLocaleDateString() : "N/A"}
                </Typography>
              </Box>
              {row.expiryDate && (
                <Chip
                  label={
                    new Date(row.expiryDate) > new Date() ? "Valid" : "Expired"
                  }
                  size="small"
                  sx={{
                    bgcolor: new Date(row.expiryDate) > new Date() ? "#e8f5e8" : "#ffebee",
                    color: new Date(row.expiryDate) > new Date() ? "#2e7d32" : "#d32f2f",
                    fontWeight: "600",
                    fontSize: "10px",
                    height: "22px",
                  }}
                />
              )}
            </Box>
          </TableCell>
        );

      case "isDeals":
        return (
          <TableCell align="center">
            <CustomSwitch
              checked={row.isDeals}
              onChange={(e) =>
                onStatusChange &&
                onStatusChange(row, e.target.checked ? "Active" : "Inactive")
              }
            />
          </TableCell>
        );

      case "foodInfo":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                width: "220px",
              }}
            >
              <Avatar
                src={row.image}
                alt={row.name}
                sx={{
                  width: 45,
                  height: 45,
                  borderRadius: 2,
                  boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                }}
              >
                {/* {row.name?.charAt(0)} */}
              </Avatar>
              <Box textAlign={"left"}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "600", color: "#222", fontSize: "14px" }}
                >
                  {row.name}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#666",
                      fontSize: "12px",
                      maxWidth: "150px",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {row.description}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </TableCell>
        );

      case "dealInfo":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                width: "220px",
              }}
            >
              <Avatar
                src={row?.dealImage}
                alt={row.name}
                sx={{
                  width: 45,
                  height: 45,
                  borderRadius: 2,
                  boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                }}
              >
              </Avatar>
              <Box textAlign={"left"}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "600", color: "#222", fontSize: "14px" }}
                >
                  {row.name}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#666",
                      fontSize: "12px",
                      maxWidth: "150px",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {row.description}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </TableCell>
        );

      case "id":
        return (
          <TableCell align="center">
            <Typography
              variant="body2"
              sx={{
                fontWeight: "600",
                color: "#666",
                fontSize: "12px",
                fontFamily: "monospace",
              }}
            >
              {row._id?.slice(-8) || row.id}
            </Typography>
          </TableCell>
        );

      case "flavorInfo":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                width: "220px",
              }}
            >
              <Box textAlign={"left"}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "600", color: "#222", fontSize: "14px" }}
                >
                  {row.name}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#666",
                      fontSize: "12px",
                      maxWidth: "290px",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {row.description}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </TableCell>
        );

      case "category":
        return (
          <TableCell align="center">
            <Chip
              label={row.category?.name}
              variant="outlined"
              size="small"
              sx={{
                borderColor: "#1976d2",
                color: "#1976d2",
                fontWeight: "500",
                fontSize: "11px",
              }}
            />
          </TableCell>
        );

      case "foods":
        return (
          <TableCell align="center">
            <Box>
              <Typography
                variant="body2"
                sx={{ fontWeight: "600", color: "#222", mb: 1 }}
              >
                {row.foods?.length || 0} Items
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                {row.foods?.slice(0, 2).map((food, index) => (
                  <Typography
                    key={index}
                    variant="caption"
                    sx={{
                      color: "#666",
                      fontSize: "10px",
                      backgroundColor: "#f5f5f5",
                      padding: "2px 6px",
                      borderRadius: "4px",
                    }}
                  >
                    {food.quantity}x {food.productId?.name}
                  </Typography>
                ))}
                {row.foods?.length > 2 && (
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#999",
                      fontSize: "10px",
                      fontStyle: "italic",
                    }}
                  >
                    +{row.foods.length - 2} more
                  </Typography>
                )}
              </Box>
            </Box>
          </TableCell>
        );

      case "rating":
        return (
          <TableCell align="center">
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.5,
              }}
            >
              <Star size={16} fill="#ffc107" color="#ffc107" />
              <Typography
                variant="body2"
                sx={{ fontWeight: "600", color: "#333", fontSize: "13px" }}
              >
                {row.rating || "0.0"}
              </Typography>
            </Box>
          </TableCell>
        );

      case "orderStatus":
        return (
          <TableCell align="center">
            <CustomSelect
              value={row.orderStatus}
              onChange={(e) => onOrderStatusChange(e, row)}
            >
              <MenuItem value="Accepted">Accepted</MenuItem>
              <MenuItem value="Preparing">Preparing</MenuItem>
              <MenuItem value="Ready">Ready</MenuItem>
              <MenuItem value="Dispatched">Dispatched</MenuItem>
            </CustomSelect>
          </TableCell>
        );

      case "reviewInfo":
        return (
          <TableCell>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Avatar
                src={row.user?.avatar}
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: getAvatarColor(row.user?.name || ""),
                  fontSize: "16px",
                  fontWeight: "bold",
                  boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                }}
              >
                {getInitials(row.user?.name)}
              </Avatar>
              <Box textAlign={"left"}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "600", color: "#222", fontSize: "14px" }}
                >
                  {row.user?.name || "N/A"}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "#666", fontSize: "12px" }}
                >
                  Customer ID: {row.user?.id || "N/A"}
                </Typography>
              </Box>
            </Box>
          </TableCell>
        );

      case "productInfo":
        return (
          <TableCell>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                width: "200px",
              }}
            >
              <Avatar
                src={row.product?.image}
                alt={row.product?.name}
                sx={{
                  width: 45,
                  height: 45,
                  borderRadius: 2,
                  boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                }}
              >
                {row.product?.name?.charAt(0)}
              </Avatar>
              <Box textAlign={"left"}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "600", color: "#222", fontSize: "14px" }}
                >
                  {row.product?.name || "N/A"}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "#666", fontSize: "12px" }}
                >
                  Product ID: {row.product?.id || "N/A"}
                </Typography>
              </Box>
            </Box>
          </TableCell>
        );

      case "reviewRating":
        return (
          <TableCell align="center">
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.5,
              }}
            >
              <Star size={18} fill="#ffc107" color="#ffc107" />
              <Typography
                variant="body2"
                sx={{ fontWeight: "600", color: "#333", fontSize: "14px" }}
              >
                {row.rating || "0.0"}
              </Typography>
            </Box>
          </TableCell>
        );

      case "reviewText":
        return (
          <TableCell>
            <Box sx={{ maxWidth: "300px" }}>
              <Typography
                variant="body2"
                sx={{
                  color: "#444",
                  fontSize: "13px",
                  lineHeight: 1.4,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                }}
              >
                {row.review || "No review provided"}
              </Typography>
            </Box>
          </TableCell>
        );

      case "reviewDate":
        return (
          <TableCell>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Calendar size={16} color="#666" />
              <Typography
                variant="body2"
                sx={{ color: "#444", fontWeight: 500, fontSize: "12px" }}
              >
                {row.date ? new Date(row.date).toLocaleDateString() : "N/A"}
              </Typography>
            </Box>
          </TableCell>
        );

      case "pricing":
        return (
          <TableCell align="center">
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1 }}>
                <Typography
                  fontSize="14px"
                  sx={{ color: "#BE1E2D", fontWeight: "700" }}
                >
                  Rs. {row.dealPrice}
                </Typography>
                {row.basePrice && row.basePrice > row.dealPrice && (
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#666",
                      fontSize: "11px",
                      textDecoration: "line-through",
                    }}
                  >
                    Rs. {row.basePrice}
                  </Typography>
                )}
              </Box>
              {row.basePrice && row.basePrice > row.dealPrice && (
                <Typography
                  variant="caption"
                  sx={{
                    color: "#4caf50",
                    fontSize: "11px",
                    fontWeight: "600",
                  }}
                >
                  Save Rs. {row.basePrice - row.dealPrice}
                </Typography>
              )}
            </Box>
          </TableCell>
        );

      case "itemsCount":
        return (
          <TableCell align="center">
            <Chip
              label={`${row.itemsCount || 0} items`}
              variant="filled"
              size="small"
              sx={{
                backgroundColor: "#e3f2fd",
                color: "#1976d2",
                fontWeight: "600",
                fontSize: "11px",
              }}
            />
          </TableCell>
        );

      default:
        return (
          <TableCell>
            <Typography fontSize="13px" sx={{ color: "#333", fontWeight: 500 }}>
              {row[val]}
            </Typography>
          </TableCell>
        );
    }
  };

  // Helpers
  const getAvatarColor = (name) => {
    const colors = [
      "#1976D2",
      "#388E3C",
      "#D32F2F",
      "#7B1FA2",
      "#FF6F00",
      "#C2185B",
      "#303F9F",
      "#00796B",
    ];
    return colors[name.length % colors.length];
  };

  const getInitials = (name) =>
    name
      ? name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
      : "?";

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "#4caf50";
      case "Inactive":
        return "#f44336";
      case "Pending":
        return "#ff9800";
      case "Rejected":
        return "#f44336";
      case "Blocked":
        return "#9c27b0";
      case "On Leave":
        return "#2196f3";
      case "Delivered":
        return "#4caf50";
      case "In Progress":
        return "#2196f3";
      case "Cancelled":
        return "#f44336";
      case "Preparing":
        return "#ff9800";
      case "Out for Delivery":
        return "#9c27b0";
      case "Completed":
        return "#4caf50";
      case "Ongoing":
        return "#2196f3";
      default:
        return "#757575";
    }
  };

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  return (
    <TableContainer sx={tableStyle}>
      <Table sx={{ width: tableWidth || "100%" }}>
        <TableHead>
          <TableRow>
            {tableHeader?.map((header) => (
              <TableCell key={header.id} align={header.align || "center"}>
                <Typography
                  fontWeight={700}
                  fontSize="13px"
                  sx={{
                    textTransform: "uppercase",
                    letterSpacing: "0.8px",
                    color: "#fff",
                  }}
                >
                  {header.title}
                </Typography>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {(rowsPerPage > 0
            ? tableData?.slice(
                page * rowsPerPage,
                page * rowsPerPage + rowsPerPage
              )
            : tableData
          )?.map((row, index) => (
            <TableRow
              key={index}
              hover
              sx={{
                backgroundColor: index % 2 === 0 ? "#fafafa" : "#fff",
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: "#f9f9ff",
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                },
              }}
            >
              {displayRows.map((val) => renderCell(row, val, index))}
            </TableRow>
          ))}

          {tableData?.length === 0 && (
            <TableRow>
              <TableCell colSpan={displayRows.length} align="center">
                <Box sx={{ py: 6, textAlign: "center" }}>
                  <Typography
                    fontSize="16px"
                    fontWeight="600"
                    color="#444"
                    mb={1}
                  >
                    {isLoading
                      ? "Loading transporters..."
                      : "No transporters found"}
                  </Typography>
                  <Typography fontSize="14px" color="#777">
                    {isLoading
                      ? "Please wait while we fetch the data"
                      : "No transporters available at the moment"}
                  </Typography>
                </Box>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {showPagination && (
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={tableData?.length || 0}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Rows per page"
          sx={{
            "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
              { fontWeight: "500", color: "#666" },
          }}
        />
      )}
    </TableContainer>
  );
}
