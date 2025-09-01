import { Box, Typography, Paper, MenuItem, Stack } from "@mui/material";
import { Search, Filter, Download } from "lucide-react";
import DynamicTable from "../../../components/dynamicTable";
import { useState } from "react";
import TripTrackingDialog from "../../../components/map/tripTrackingDialog";
import CustomButton from "../../../components/customButton";
import CustomSelect from "../../../components/customSelect";
import TextInput from "../../../components/textInput";

const TripManagement = () => {
  // Map dialog state
  const [mapDialogOpen, setMapDialogOpen] = useState(false);
  const [selectedTripData, setSelectedTripData] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [tripsData] = useState([
    {
      tripId: "TRIP-2001",
      user: {
        id: "USR-201",
        name: "Carlos Martínez",
        phone: "+34 612 345 678",
        location: { lat: 40.4168, lng: -3.7038 }, // Madrid
      },
      driver: {
        id: "DRV-201",
        name: "Javier López",
        phone: "+34 699 112 233",
        car: "Seat León 2019",
        plate: "MAD-123",
        location: { lat: 40.42, lng: -3.705 },
      },
      pickup: {
        address: "Puerta del Sol, Madrid",
        lat: 40.4169,
        lng: -3.7035,
      },
      dropoff: {
        address: "Aeropuerto Adolfo Suárez Madrid-Barajas",
        lat: 40.4719,
        lng: -3.5626,
      },
      distanceKm: 18.2,
      durationMin: 30,
      price: 25,
      paymentMethod: "Card",
      status: "Completed",
      createdAt: "2025-08-28T08:10:00Z",
      completedAt: "2025-08-28T08:40:00Z",
      rating: { userToDriver: 5, driverToUser: 5 },
    },
    {
      tripId: "TRIP-2002",
      user: {
        id: "USR-202",
        name: "María González",
        phone: "+34 634 987 654",
        location: { lat: 41.3851, lng: 2.1734 }, // Barcelona
      },
      driver: {
        id: "DRV-202",
        name: "Pedro Sánchez",
        phone: "+34 611 556 778",
        car: "Renault Clio 2020",
        plate: "BCN-456",
        location: { lat: 41.39, lng: 2.18 },
      },
      pickup: {
        address: "Plaça de Catalunya, Barcelona",
        lat: 41.387,
        lng: 2.17,
      },
      dropoff: {
        address: "Camp Nou Stadium, Barcelona",
        lat: 41.3809,
        lng: 2.1228,
      },
      distanceKm: 7.5,
      durationMin: 20,
      price: 12,
      paymentMethod: "Cash",
      status: "Completed",
      createdAt: "2025-08-28T09:00:00Z",
      completedAt: "2025-08-28T09:20:00Z",
      rating: { userToDriver: 4, driverToUser: 5 },
    },
    {
      tripId: "TRIP-2003",
      user: {
        id: "USR-203",
        name: "Lucía Fernández",
        phone: "+34 622 334 556",
        location: { lat: 39.4699, lng: -0.3763 }, // Valencia
      },
      driver: {
        id: "DRV-203",
        name: "Antonio Ruiz",
        phone: "+34 655 778 899",
        car: "Volkswagen Golf 2021",
        plate: "VLC-789",
        location: { lat: 39.47, lng: -0.38 },
      },
      pickup: {
        address: "Ciudad de las Artes y las Ciencias, Valencia",
        lat: 39.4541,
        lng: -0.3529,
      },
      dropoff: {
        address: "Estación del Norte, Valencia",
        lat: 39.4656,
        lng: -0.3774,
      },
      distanceKm: 5.3,
      durationMin: 15,
      price: 9,
      paymentMethod: "Wallet",
      status: "Ongoing",
      createdAt: "2025-08-28T10:00:00Z",
      completedAt: null,
      rating: null,
    },
    {
      tripId: "TRIP-2004",
      user: {
        id: "USR-204",
        name: "Sofía Ramírez",
        phone: "+34 644 223 344",
        location: { lat: 37.3891, lng: -5.9845 }, // Sevilla
      },
      driver: {
        id: "DRV-204",
        name: "Miguel Torres",
        phone: "+34 677 889 900",
        car: "Hyundai Tucson 2018",
        plate: "SEV-222",
        location: { lat: 37.392, lng: -5.99 },
      },
      pickup: {
        address: "Metropol Parasol, Sevilla",
        lat: 37.3925,
        lng: -5.9923,
      },
      dropoff: {
        address: "Estadio Ramón Sánchez-Pizjuán, Sevilla",
        lat: 37.3831,
        lng: -5.9706,
      },
      distanceKm: 6.1,
      durationMin: 18,
      price: 10,
      paymentMethod: "Card",
      status: "Cancelled",
      createdAt: "2025-08-28T11:15:00Z",
      completedAt: null,
      rating: null,
    },
    {
      tripId: "TRIP-2005",
      user: {
        id: "USR-205",
        name: "Diego Navarro",
        phone: "+34 633 112 223",
        location: { lat: 36.7213, lng: -4.4214 },
      },
      driver: {
        id: "DRV-205",
        name: "Raúl Morales",
        phone: "+34 688 445 667",
        car: "Kia Sportage 2022",
        plate: "MLG-555",
        location: { lat: 36.72, lng: -4.43 },
      },
      pickup: {
        address: "Calle Larios, Málaga",
        lat: 36.7208,
        lng: -4.42,
      },
      dropoff: {
        address: "Málaga Airport (AGP)",
        lat: 36.675,
        lng: -4.4991,
      },
      distanceKm: 11.2,
      durationMin: 25,
      price: 18,
      paymentMethod: "Card",
      status: "Completed",
      createdAt: "2025-08-28T12:00:00Z",
      completedAt: "2025-08-28T12:25:00Z",
      rating: { userToDriver: 5, driverToUser: 5 },
    },
  ]);

  const handleMapClick = (row) => {
    console.log("Map clicked for trip ID:", row.tripId);
    const trip = tripsData.find((trip) => trip.tripId === row.tripId);
    if (trip) {
      setSelectedTripData(trip);
      setMapDialogOpen(true);
    }
  };

  const handleCloseMapDialog = () => {
    setMapDialogOpen(false);
    setSelectedTripData(null);
  };

  const tableHeaders = [
    { id: "tripId", title: "Trip ID", align: "center" },
    { id: "user", title: "User Info", align: "left" },
    { id: "driver", title: "Driver Info", align: "left" },
    { id: "price", title: "Price ($)", align: "center" },
    { id: "status", title: "Status", align: "center" },
    { id: "createdAt", title: "Created At", align: "center" },
    { id: "actionsTripMap", title: "Actions", align: "center" },
  ];

  const displayRows = [
    "tripId",
    "user",
    "driver",
    "price",
    "status",
    "createdAt",
    "actionsTripMap",
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }} textAlign={"left"}>
        <Typography variant="h4" sx={{ fontWeight: "700" }}>
          Trip Management
        </Typography>
        <Typography variant="body1" sx={{ color: "#666", fontSize: "12px" }}>
          Track all trips—details of users, drivers, pickup/dropoff locations,
          and journey status.
        </Typography>
      </Box>

      <Paper elevation={1} sx={{ borderRadius: "16px" }}>
        <Stack spacing={2} sx={{ p: 3, borderBottom: "1px solid #E5E7EB" }}>
          {/* Simple Row Layout */}
          <Stack direction="row" justifyContent="space-between" spacing={2} alignItems="center">
            {/* Search Input */}
            <TextInput
              placeholder="Search users..."
              onChange={(e) => setSearchQuery(e.target.value)}
              InputStartIcon={<Search size={20} color="#6B7280" />}
              width="300px"
              inputBgColor="#F9FAFB"
            />

            <Box
              display={"flex"}
              gap={2}
              justifyContent={"flex-end"}
              width={"30%"}
            >
              {/* Status Filter */}
              <CustomSelect
                placeholder="Filter by status"
                onChange={(e) => setStatusFilter(e.target.value)}
                icon={<Filter size={18} color="#6B7280" />}
              >
                <MenuItem value="">All Status</MenuItem>
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Blocked">Blocked</MenuItem>
              </CustomSelect>

              {/* Export Button */}
              <CustomButton
                btnLabel="Export"
                handlePressBtn={() => console.log("Export button clicked")}
                startIcon={<Download size={18} />}
                variant="authbutton"
                width="120px"
                height="36px"
                fullWidth={true}
                sx={{ ml: "auto" }}
              />
            </Box>
          </Stack>
        </Stack>

        <DynamicTable
          tableHeader={tableHeaders}
          tableData={tripsData}
          displayRows={displayRows}
          showDelete={false}
          showPagination={true}
          isLoading={false}
          onMapClick={handleMapClick}
        />
      </Paper>

      {/* Trip Tracking Map Dialog */}
      <TripTrackingDialog
        open={mapDialogOpen}
        onClose={handleCloseMapDialog}
        tripData={selectedTripData}
      />
    </Box>
  );
};

export default TripManagement;
