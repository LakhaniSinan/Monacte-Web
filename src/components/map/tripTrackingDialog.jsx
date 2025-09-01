import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Box,
  Divider,
  Typography,
  Chip,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import {
  GoogleMap,
  useJsApiLoader,
  MarkerF,
  DirectionsRenderer,
} from "@react-google-maps/api";
import {
  containerStyle,
  mapOptions,
  directionsOptions,
  createCustomMarker,
  getStatusColor,
} from "./mapStyles";

const TripTrackingDialog = ({ open, onClose, tripData }) => {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyAvPVhgFVY2qv4c6kvukvIP2krPJe9dZGA",
    libraries: ["places", "geometry"],
  });

  const [mapCenter, setMapCenter] = useState({ lat: 37.7749, lng: -122.4194 });
  const [directions, setDirections] = useState(null);
  const [driverLocation, setDriverLocation] = useState(null);

  useEffect(() => {
    if (tripData && tripData.pickup && tripData.dropoff) {
      // Set map center to midpoint between pickup and dropoff
      const pickupLat = tripData.pickup.lat;
      const pickupLng = tripData.pickup.lng;
      const dropoffLat = tripData.dropoff.lat;
      const dropoffLng = tripData.dropoff.lng;

      const midLat = (pickupLat + dropoffLat) / 2;
      const midLng = (pickupLng + dropoffLng) / 2;

      setMapCenter({ lat: midLat, lng: midLng });

      // Calculate driver position based on trip status
      let driverPos = null;
      if (tripData.status === "Ongoing") {
        // Driver is somewhere between pickup and dropoff (randomly positioned for demo)
        const progress = Math.random() * 0.7 + 0.15; // 15% to 85% of the way
        driverPos = {
          lat: pickupLat + (dropoffLat - pickupLat) * progress,
          lng: pickupLng + (dropoffLng - pickupLng) * progress,
        };
      } else if (tripData.status === "Completed") {
        // Driver reached dropoff
        driverPos = { lat: dropoffLat, lng: dropoffLng };
      } else if (tripData.status === "Cancelled") {
        // Driver is at pickup location
        driverPos = { lat: pickupLat, lng: pickupLng };
      }
      setDriverLocation(driverPos);

      // Calculate directions
      if (isLoaded && window.google) {
        const directionsService = new window.google.maps.DirectionsService();

        directionsService.route(
          {
            origin: { lat: pickupLat, lng: pickupLng },
            destination: { lat: dropoffLat, lng: dropoffLng },
            travelMode: window.google.maps.TravelMode.DRIVING,
          },
          (result, status) => {
            if (status === window.google.maps.DirectionsStatus.OK) {
              setDirections(result);
            }
          }
        );
      }
    }
  }, [tripData, isLoaded]);

  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading...</div>;

  const getTripStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "success";
      case "Ongoing":
        return "warning";
      case "Cancelled":
        return "error";
      default:
        return "default";
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        Trip Tracking - {tripData?.tripId}
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Divider sx={{ my: 1 }} />

        {/* Trip Status and Info */}
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
            <Typography variant="h6">Trip Status:</Typography>
            <Chip
              label={tripData?.status}
              color={getTripStatusColor(tripData?.status)}
              variant="filled"
            />
          </Box>
        </Box>

        {/* Map */}
        <Box
          sx={{
            height: 400,
            width: "100%",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={mapCenter}
            zoom={12}
            options={mapOptions}
          >
            {/* Pickup Marker */}
            {tripData?.pickup && (
              <MarkerF
                position={{
                  lat: tripData.pickup.lat,
                  lng: tripData.pickup.lng,
                }}
                icon={createCustomMarker("pickup")}
                title={`Pickup: ${tripData.pickup.address}`}
              />
            )}

            {/* Dropoff Marker */}
            {tripData?.dropoff && (
              <MarkerF
                position={{
                  lat: tripData.dropoff.lat,
                  lng: tripData.dropoff.lng,
                }}
                icon={createCustomMarker("dropoff")}
                title={`Dropoff: ${tripData.dropoff.address}`}
              />
            )}

            {driverLocation && (
              <MarkerF
                position={driverLocation}
                icon={createCustomMarker("car", tripData?.driver?.car)}
                title={`car: ${tripData?.driver?.name} - ${tripData?.driver?.car}`}
                animation={window.google?.maps?.Animation?.BOUNCE}
              />
            )}

            {/* Directions */}
            {directions && (
              <DirectionsRenderer
                directions={directions}
                options={directionsOptions}
              />
            )}
          </GoogleMap>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default TripTrackingDialog;
