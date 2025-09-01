import { Box, Typography, Paper, Stack } from "@mui/material";
import DynamicTable from "../../../components/dynamicTable";
import AddEditFlavorDialog from "./addEditFlavors";
import { useState } from "react";
import { Plus } from "lucide-react";
import CustomButton from "../../../components/customButton";

export const flavors = [
  {
    id: "1",
    name: "Chicken Tikka",
    description: "Spicy chicken with tikka masala flavoring",
    category: "Pizza",
    isActive: true,
    createdAt: "2025-01-15",
    updatedAt: "2025-01-15",
  },
  {
    id: "2",
    name: "BBQ Chicken",
    description: "Smoky barbecue chicken with special sauce",
    category: "Pizza",
    isActive: true,
    createdAt: "2025-01-14",
    updatedAt: "2025-01-14",
  },
  {
    id: "3",
    name: "Spicy Beef",
    description: "Hot and spicy beef with chili flavoring",
    category: "Burger",
    isActive: false,
    createdAt: "2025-01-13",
    updatedAt: "2025-01-13",
  },
  {
    id: "4",
    name: "Mint Chocolate",
    description: "Cool mint with rich chocolate taste",
    category: "Biryani",
    isActive: true,
    createdAt: "2025-01-12",
    updatedAt: "2025-01-12",
  },
  {
    id: "5",
    name: "Garlic Butter",
    description: "Rich garlic with creamy butter flavor",
    category: "Pasta",
    isActive: true,
    createdAt: "2025-01-11",
    updatedAt: "2025-01-11",
  },
];

const FlavorManagement = () => {
  // Simple state
  const [flavorData, setFlavorData] = useState(flavors);
  const [addEditDialogOpen, setAddEditDialogOpen] = useState(false);
  const [selectedFlavor, setSelectedFlavor] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  // Simple handlers

  const handleAdd = () => {
    setSelectedFlavor(null);
    setIsEditMode(false);
    setAddEditDialogOpen(true);
  };

  const handleEdit = (flavor) => {
    setSelectedFlavor(flavor);
    setIsEditMode(true);
    setAddEditDialogOpen(true);
  };

  const handleDelete = (flavor) => {
    if (window.confirm(`Are you sure you want to delete ${flavor.name} flavor?`)) {
      setFlavorData((prev) => prev.filter((f) => f.id !== flavor.id));
    }
  };

  const handleStatusChange = (flavorId, newStatus) => {
    setFlavorData((prev) =>
      prev.map((flavor) =>
        flavor.id === flavorId
          ? { ...flavor, isActive: newStatus === "Active" }
          : flavor
      )
    );
  };

  const handleSaveFlavor = (flavorDataToSave) => {
    if (isEditMode) {
      setFlavorData((prev) =>
        prev.map((flavor) =>
          flavor.id === flavorDataToSave.id
            ? { ...flavor, ...flavorDataToSave }
            : flavor
        )
      );
    } else {
      const newFlavor = {
        ...flavorDataToSave,
        id: `${Date.now()}`,
      };
      setFlavorData((prev) => [...prev, newFlavor]);
    }
  };

  // Simple table config
  const tableHeaders = [
    { id: "id", title: "ID", align: "center" },
    { id: "flavorInfo", title: "Flavor Info", align: "left" },
    { id: "category", title: "Category", align: "center" },
    { id: "activityStatus", title: "Status", align: "center" },
    { id: "actions", title: "Actions", align: "center" },
  ];

  const displayRows = ["id", "flavorInfo", "category", "activityStatus", "actions"];

  // Simple data transform
  const transformedData = flavorData.map((flavor) => ({
    ...flavor,
    status: flavor.isActive ? "Active" : "Inactive",
  }));

  return (
    <Box sx={{ p: 3 }}>
      {/* Page Header */}
      <Box sx={{ mb: 3 }} textAlign={"left"}>
        <Typography variant="h4" sx={{ fontWeight: "700" }}>
          Flavor Management
        </Typography>
        <Typography variant="body1" sx={{ color: "#666", fontSize: "12px" }}>
          Manage flavors for your food items in the restaurant system.
        </Typography>
      </Box>

      {/* Main Content */}
      <Paper elevation={1} sx={{ borderRadius: "16px" }}>
        {/* Simple Header */}
        <Stack spacing={2} sx={{ p: 3, borderBottom: "1px solid #E5E7EB" }}>
          <Stack direction="row" justifyContent="flex-end">
            <CustomButton
              btnLabel="Add Flavor"
              handlePressBtn={handleAdd}
              startIcon={<Plus size={18} />}
              variant="authbutton"
              width="160px"
              height="36px"
            />
          </Stack>
        </Stack>

        {/* Dynamic Table */}
        <DynamicTable
          tableHeader={tableHeaders}
          tableData={transformedData}
          displayRows={displayRows}
          showPagination={true}
          isLoading={false}
          onEdit={handleEdit}
          onDelete={handleDelete}
          showDelete={true}
          onStatusChange={handleStatusChange}
        />
      </Paper>

      {/* Add/Edit Flavor Dialog */}
      <AddEditFlavorDialog
        open={addEditDialogOpen}
        onClose={() => {
          setAddEditDialogOpen(false);
          setSelectedFlavor(null);
          setIsEditMode(false);
        }}
        flavor={selectedFlavor}
        isEditMode={isEditMode}
        onSave={handleSaveFlavor}
      />
    </Box>
  );
};

export default FlavorManagement;
