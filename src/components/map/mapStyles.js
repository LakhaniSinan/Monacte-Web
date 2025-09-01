// Map styling aur configuration constants
import bikeImage from "../../assets/bike.png";
import carImage from "../../assets/car.png";
import restaurantImage from "../../assets/restaurant.png";
import homeImage from "../../assets/home.png";
import carImageRed from "../../assets/car-yellow.png";

export const containerStyle = {
  width: "100%",
  height: "400px",
};

// Map styling options
export const mapOptions = {
  disableDefaultUI: true,
  zoomControl: true,
  mapTypeControl: false,
  scaleControl: false,
  streetViewControl: false,
  rotateControl: false,
  fullscreenControl: false,
  styles: [
    {
      featureType: "poi",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "poi.business",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "transit",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "administrative.country",
      elementType: "labels",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "administrative.province",
      elementType: "labels",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "administrative.locality",
      elementType: "labels",
      stylers: [{ visibility: "simplified" }],
    },
    {
      featureType: "landscape",
      elementType: "all",
      stylers: [{ color: "#f5f5f5" }],
    },
    {
      featureType: "water",
      elementType: "all",
      stylers: [{ color: "#a2d2ff" }],
    },
    {
      featureType: "road",
      elementType: "geometry",
      stylers: [{ color: "#ffffff" }, { weight: 1.2 }],
    },
    {
      featureType: "road",
      elementType: "labels",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "road.highway",
      elementType: "geometry",
      stylers: [{ color: "#f0f0f0" }, { weight: 1.8 }],
    },
    {
      featureType: "road.arterial",
      elementType: "geometry",
      stylers: [{ color: "#ffffff" }, { weight: 1.4 }],
    },
    // Building styling
    {
      featureType: "administrative",
      elementType: "geometry",
      stylers: [{ color: "#e8e8e8" }],
    },
    // Clean borders
    {
      featureType: "administrative.country",
      elementType: "geometry.stroke",
      stylers: [{ color: "#cccccc" }, { weight: 0.5 }],
    },
    // Remove road labels but keep essential ones
    {
      featureType: "road.local",
      elementType: "labels",
      stylers: [{ visibility: "off" }],
    },
  ],
};

// Direction polyline styling options
export const directionsOptions = {
  suppressMarkers: true,
  polylineOptions: {
    strokeColor: "#00d4aa",
    strokeWeight: 5,
    strokeOpacity: 1,
    icons: [
      {
        icon: {
          path: "M 0,-1 0,1",
          strokeOpacity: 1,
          scale: 3,
          strokeColor: "#ffffff",
        },
        offset: "0",
        repeat: "20px",
      },
    ],
  },
};

// Vehicle image helper function
export const getVehicleImage = (vehicle) => {
  if (!vehicle) return bikeImage;
  const vehicleLower = vehicle.toLowerCase();
  if (vehicleLower.includes("car")) {
    return carImage;
  }
  return bikeImage; // default to bike for motorcycle, scooter, bike
};

// Custom marker creation function
export const createCustomMarker = (type, vehicle = null) => {
  switch (type) {
    case "restaurant":
      return {
        url: restaurantImage,
        scaledSize: new window.google.maps.Size(40, 40),
        anchor: new window.google.maps.Point(25, 25),
      };

    case "user":
      return {
        url: homeImage,
        scaledSize: new window.google.maps.Size(40, 40),
        anchor: new window.google.maps.Point(25, 25),
      };

    case "rider":
      return {
        url: getVehicleImage(vehicle),
        scaledSize: new window.google.maps.Size(35, 35),
        anchor: new window.google.maps.Point(22.5, 22.5),
      };

    case "pickup":
      return {
        url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30">
            <circle cx="15" cy="15" r="12" fill="#4CAF50" stroke="#2E7D32" stroke-width="2"/>
            <text x="15" y="20" font-size="12" text-anchor="middle" fill="white">A</text>
          </svg>
        `)}`,
        scaledSize: new window.google.maps.Size(30, 30),
        anchor: new window.google.maps.Point(15, 15),
      };

    case "dropoff":
      return {
        url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30">
            <circle cx="15" cy="15" r="12" fill="#FF5722" stroke="#D84315" stroke-width="2"/>
            <text x="15" y="20" font-size="12" text-anchor="middle" fill="white">B</text>
          </svg>
        `)}`,
        scaledSize: new window.google.maps.Size(30, 30),
        anchor: new window.google.maps.Point(15, 15),
      };

    case "driver":
      return {
        url: getVehicleImage(vehicle),
        scaledSize: new window.google.maps.Size(35, 35),
        anchor: new window.google.maps.Point(22.5, 22.5),
      };

    case "car":
      return {
        url: carImageRed,
        scaledSize: new window.google.maps.Size(35, 35),
        anchor: new window.google.maps.Point(22.5, 22.5),
      };

    default:
      return {
        url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30">
            <circle cx="15" cy="15" r="10" fill="#666" stroke="#333" stroke-width="2"/>
            <text x="15" y="20" font-size="12" text-anchor="middle" fill="white">📍</text>
          </svg>
        `)}`,
        scaledSize: new window.google.maps.Size(30, 30),
        anchor: new window.google.maps.Point(15, 15),
      };
  }
};

// Status color helper function
export const getStatusColor = (status) => {
  switch (status) {
    case "Delivered":
      return "success";
    case "Out for Delivery":
      return "warning";
    case "In Progress":
      return "info";
    case "Preparing":
      return "secondary";
    case "Pending":
      return "default";
    default:
      return "default";
  }
};
