import { Box, Typography, Paper } from "@mui/material";
import DynamicTable from "../../../components/dynamicTable";
import { useState } from "react";
import ItemListDialog from "./itemDialog";
import OrderTrackingDialog from "../../../components/map/orderTrackingDialog";

const VendorOrders = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedOrderItems, setSelectedOrderItems] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  // Map dialog state
  const [mapDialogOpen, setMapDialogOpen] = useState(false);
  const [selectedOrderData, setSelectedOrderData] = useState(null);

  const [ordersData, setOrdersData] = useState([
    {
      id: 101,
      user: {
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "+44 7700 111222",
        address: "221B Baker Street, London, UK",
        location: { lat: 51.5237, lng: -0.1586 },
      },
      restaurant: {
        name: "London Spice Hub",
        address: "23 Brick Lane, London, UK",
        location: { lat: 51.5205, lng: -0.071 },
      },
      rider: {
        name: "David Miller",
        phone: "+44 7700 333444",
        vehicle: "Bike - LDN 1234",
      },
      items: [
        { name: "Chicken Biryani", qty: 2, price: 12 },
        { name: "Garlic Naan", qty: 4, price: 2 },
      ],
      deliveryCharge: 3,
      totalAmount: 33, // 12*2 + 2*4 + 3
      orderStatus: "Dispatched",
      orderDate: "2024-08-21",
    },
    {
      id: 102,
      user: {
        name: "Emily Johnson",
        email: "emily.j@example.com",
        phone: "+44 7700 555666",
        address: "11 Oxford Street, Manchester, UK",
        location: { lat: 53.478, lng: -2.242 },
      },
      restaurant: {
        name: "Manchester Pizza World",
        address: "11 Oxford Street, Manchester, UK",
        location: { lat: 53.4808, lng: -2.2426 },
      },
      rider: {
        name: "Ahmed Ali",
        phone: "+44 7700 777888",
        vehicle: "Car - MCR 5678",
      },
      items: [
        { name: "Pepperoni Pizza", qty: 1, price: 15 },
        { name: "Coke", qty: 2, price: 2 },
      ],
      deliveryCharge: 4,
      totalAmount: 23, // 15 + (2*2) + 4
      orderStatus: "Accepted",
      orderDate: "2024-08-25",
    },
    {
      id: 103,
      user: {
        name: "Sarah Wilson",
        email: "sarah.w@example.com",
        phone: "+44 7700 999000",
        address: "45 King Street, Birmingham, UK",
        location: { lat: 52.4862, lng: -1.8904 },
      },
      restaurant: {
        name: "Birmingham Burger Palace",
        address: "78 High Street, Birmingham, UK",
        location: { lat: 52.4796, lng: -1.9026 },
      },
      rider: {
        name: "Mike Thompson",
        phone: "+44 7700 111222",
        vehicle: "Scooter - BHM 9999",
      },
      items: [
        { name: "Beef Burger", qty: 1, price: 8 },
        { name: "French Fries", qty: 2, price: 3 },
        { name: "Milkshake", qty: 1, price: 4 },
      ],
      deliveryCharge: 2.5,
      totalAmount: 20.5, // 8 + (3*2) + 4 + 2.5
      orderStatus: "Preparing",
      orderDate: "2024-08-26",
    },
    {
      id: 104,
      user: {
        name: "Robert Brown",
        email: "robert.b@example.com",
        phone: "+44 7700 333444",
        address: "12 Queen Street, Liverpool, UK",
        location: { lat: 53.4084, lng: -2.9916 },
      },
      restaurant: {
        name: "Liverpool Fish & Chips",
        address: "34 Albert Dock, Liverpool, UK",
        location: { lat: 53.4008, lng: -2.9944 },
      },
      rider: {
        name: "Lisa Garcia",
        phone: "+44 7700 555666",
        vehicle: "Bike - LPL 7777",
      },
      items: [
        { name: "Fish & Chips", qty: 1, price: 10 },
        { name: "Mushy Peas", qty: 1, price: 2 },
      ],
      deliveryCharge: 3.5,
      totalAmount: 15.5, // 10 + 2 + 3.5
      orderStatus: "Dispatched",
      orderDate: "2024-08-27",
    },
    {
      id: 105,
      user: {
        name: "Jennifer Davis",
        email: "jennifer.d@example.com",
        phone: "+44 7700 777888",
        address: "89 Park Lane, Leeds, UK",
        location: { lat: 53.8008, lng: -1.5491 },
      },
      restaurant: {
        name: "Leeds Curry House",
        address: "56 Briggate, Leeds, UK",
        location: { lat: 53.7969, lng: -1.5456 },
      },
      rider: {
        name: "Tom Anderson",
        phone: "+44 7700 999000",
        vehicle: "Car - LDS 5555",
      },
      items: [
        { name: "Lamb Curry", qty: 1, price: 14 },
        { name: "Basmati Rice", qty: 1, price: 3 },
        { name: "Naan Bread", qty: 2, price: 2 },
        { name: "Mango Lassi", qty: 1, price: 3 },
      ],
      deliveryCharge: 4,
      totalAmount: 28, // 14 + 3 + (2*2) + 3 + 4
      orderStatus: "Preparing",
      orderDate: "2024-08-28",
    },
  ]);

  const viewItems = (orderId) => {
    console.log("View items clicked for order ID:", orderId);
    const order = ordersData.find((order) => order.id === orderId);
    console.log("Found order:", order);
    if (order) {
      setSelectedOrderItems(order.items);
      setSelectedOrderId(orderId);
      setDialogOpen(true);
      console.log("Dialog should open now");
    }
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedOrderItems([]);
    setSelectedOrderId(null);
  };

  const handleMapClick = (row) => {
    console.log("Map clicked for order ID:", row.id);
    const order = ordersData.find((order) => order.id === row.id);
    if (order) {
      setSelectedOrderData(order);
      setMapDialogOpen(true);
    }
  };

  const handleCloseMapDialog = () => {
    setMapDialogOpen(false);
    setSelectedOrderData(null);
  };

  const handleOrderStatusChange = (e, row) => {
    const newStatus = e.target.value;
    console.log(
      "Order status changed for order ID:",
      row.id,
      "to:",
      newStatus
    );
    
    // Update orders data with new status
    setOrdersData(prevOrders => 
      prevOrders.map(order => 
        order.id === row.id 
          ? { ...order, orderStatus: newStatus }
          : order
      )
    );
  };

  const tableHeaders = [
    { id: "id", title: "Order ID", align: "center" },
    { id: "user", title: "User Info", align: "left" },
    // { id: "restaurant", title: "Restaurant", align: "left" },
    { id: "rider", title: "Rider Info", align: "left" },
    { id: "items", title: "Items", align: "left" },
    { id: "deliveryCharge", title: "Delivery Charge", align: "center" },
    { id: "totalAmount", title: "Total Amount", align: "center" },
    { id: "orderStatus", title: "Status", align: "center" },
    { id: "orderDate", title: "Order Date", align: "center" },
    { id: "actionsMap", title: "Actions", align: "center" },
  ];

  const displayRows = [
    "id",
    "user",
    // "restaurant",
    "rider",
    "items",
    "deliveryCharge",
    "totalAmount",
    "orderStatus",
    "orderDate",
    "actionsMap",
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }} textAlign={"left"}>
        <Typography variant="h4" sx={{ fontWeight: "700" }}>
          Orders Management
        </Typography>
        <Typography variant="body1" sx={{ color: "#666", fontSize: "12px" }}>
          Track all customer orders—details of users, restaurants, riders, and
          delivery.
        </Typography>
      </Box>

      {/* Table */}
      <Paper elevation={1} sx={{ borderRadius: "16px" }}>
        <DynamicTable
          tableHeader={tableHeaders}
          tableData={ordersData}
          displayRows={displayRows}
          showDelete={false}
          showPagination={true}
          isLoading={false}
          onMapClick={handleMapClick}
          viewItems={viewItems}
          onOrderStatusChange={handleOrderStatusChange}
        />
      </Paper>

      {/* Item List Dialog */}
      <ItemListDialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        items={selectedOrderItems}
        orderId={selectedOrderId}
      />

      {/* Order Tracking Map Dialog */}
      <OrderTrackingDialog
        open={mapDialogOpen}
        onClose={handleCloseMapDialog}
        orderData={selectedOrderData}
      />
    </Box>
  );
};

export default VendorOrders;
