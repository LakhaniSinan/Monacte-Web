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
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { GoogleMap, useJsApiLoader, MarkerF, DirectionsRenderer } from "@react-google-maps/api";
import { 
  containerStyle, 
  mapOptions, 
  directionsOptions, 
  createCustomMarker, 
  getStatusColor 
} from "./mapStyles";

const OrderTrackingDialog = ({ open, onClose, orderData }) => {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyAvPVhgFVY2qv4c6kvukvIP2krPJe9dZGA",
    libraries: ["places", "geometry"],
  });

  const [mapCenter, setMapCenter] = useState({ lat: 37.7749, lng: -122.4194 });
  const [directions, setDirections] = useState(null);
  const [riderLocation, setRiderLocation] = useState(null);

  useEffect(() => {
    if (orderData && orderData.user && orderData.restaurant) {
      // Set map center to midpoint between user and restaurant
      const userLat = orderData.user.location.lat;
      const userLng = orderData.user.location.lng;
      const restLat = orderData.restaurant.location.lat;
      const restLng = orderData.restaurant.location.lng;
      
      const midLat = (userLat + restLat) / 2;
      const midLng = (userLng + restLng) / 2;
      
      setMapCenter({ lat: midLat, lng: midLng });

      // Calculate rider position based on order status
      let riderPos = null;
      if (orderData.status === "Out for Delivery" || orderData.status === "In Progress") {
        // Rider is somewhere between restaurant and user (randomly positioned for demo)
        const progress = Math.random() * 0.7 + 0.15; // 15% to 85% of the way
        riderPos = {
          lat: restLat + (userLat - restLat) * progress,
          lng: restLng + (userLng - restLng) * progress,
        };
      } else if (orderData.status === "Preparing") {
        // Rider is at restaurant
        riderPos = { lat: restLat, lng: restLng };
      } else if (orderData.status === "Delivered") {
        // Rider reached user
        riderPos = { lat: userLat, lng: userLng };
      }
      setRiderLocation(riderPos);

      // Calculate directions
      if (isLoaded && window.google) {
        const directionsService = new window.google.maps.DirectionsService();
        
        directionsService.route(
          {
            origin: { lat: restLat, lng: restLng },
            destination: { lat: userLat, lng: userLng },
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
  }, [orderData, isLoaded]);

  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading...</div>;



  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        Order Tracking - #{orderData?.id}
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
        
        {/* Order Status and Info */}
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
            <Typography variant="h6">
              Order Status:
            </Typography>
            <Chip 
              label={orderData?.status} 
              color={getStatusColor(orderData?.status)}
              variant="filled"
            />
          </Box>


        </Box>

        {/* Map */}
        <Box sx={{ height: 400, width: "100%", borderRadius: 2, overflow: "hidden" }}>
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={mapCenter}
            zoom={12}
            options={mapOptions}
          >
            {/* Restaurant Marker */}
            {orderData?.restaurant?.location && (
              <MarkerF
                position={orderData.restaurant.location}
                icon={createCustomMarker("restaurant")}
                title={`Restaurant: ${orderData.restaurant.name}`}
              />
            )}

            {/* User Marker */}
            {orderData?.user?.location && (
              <MarkerF
                position={orderData.user.location}
                icon={createCustomMarker("user")}
                title={`Customer: ${orderData.user.name}`}
              />
            )}

            {/* Rider Marker */}
            {riderLocation && (
              <MarkerF
                position={riderLocation}
                icon={createCustomMarker("rider", orderData?.rider?.vehicle)}
                title={`Rider: ${orderData?.rider?.name} - ${orderData?.rider?.vehicle}`}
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

export default OrderTrackingDialog;
