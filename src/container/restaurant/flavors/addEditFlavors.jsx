import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Avatar,
  Divider,
  Alert,
  IconButton,
  Grid,
  MenuItem,
} from "@mui/material";
import { X, Palette, FileText } from "lucide-react";
import TextInput from "../../../components/textInput";   
import CustomButton from "../../../components/customButton";
import CustomSelect from "../../../components/customSelect";

const AddEditFlavorDialog = ({
  open,
  onClose,
  flavor,
  isEditMode,
  onSave,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    isActive: true,
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Available categories for selection
  const categories = [
    "Pizza",
    "Burger", 
    "Biryani",
    "Pasta",
    "Karahi",
    "Sandwich",
    "Salad",
    "Dessert"
  ];

  // Form initialize
  useEffect(() => {
    if (flavor && isEditMode) {
      setFormData({
        name: flavor.name || "",
        description: flavor.description || "",
        category: flavor.category || "",
        isActive: flavor.isActive !== undefined ? flavor.isActive : true,
      });
    } else {
      setFormData({
        name: "",
        description: "",
        category: "",
        isActive: true,
      });
    }
    setErrors({});
  }, [flavor, isEditMode, open]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Flavor name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Flavor name must be at least 2 characters";
    }
    
    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    } else if (formData.description.trim().length < 10) {
      newErrors.description = "Description must be at least 10 characters";
    }
    
    if (!formData.category.trim()) {
      newErrors.category = "Category is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;
    setIsLoading(true);
    
    try {
      const dataToSave = {
        ...formData,
        name: formData.name.trim(),
        description: formData.description.trim(),
        category: formData.category.trim(),
        ...(isEditMode && flavor ? { id: flavor.id } : {}),
      };
      await onSave?.(dataToSave);
      onClose();
    } catch (e) {
      console.error("Error saving flavor:", e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{ sx: { borderRadius: 3, boxShadow: 4 } }}
    >
      {/* Title */}
      <DialogTitle
        sx={{
          pb: 1,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "linear-gradient(90deg,rgb(124, 6, 6), #BE1E2D)",
          color: "white",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar sx={{ bgcolor: "rgba(255,255,255,0.2)" }}>
            <Palette size={20} />
          </Avatar>
          <Typography fontWeight={600} color="white">
            {isEditMode
              ? `Edit Flavor: ${flavor?.name}`
              : "Add New Flavor"}
          </Typography>
        </Box>
        <IconButton onClick={onClose} sx={{ color: "white" }}>
          <X size={20} />
        </IconButton>
      </DialogTitle>

      {/* Content */}
      <DialogContent sx={{ pt: 3 }}>
        <Box display="flex" flexDirection="column" gap={3} mt={2}>
          {/* Basic Info */}
          <Grid container spacing={2}>
            <Grid item size={{ xs: 12, sm: 6 }}>
              <TextInput
                showLabel="Flavor Name"
                placeholder="e.g., Chicken Tikka, BBQ Sauce"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                InputStartIcon={<FileText size={18} color="#666" />}
                error={!!errors.name}
                helperText={errors.name}
                fullWidth
              />
            </Grid>

            <Grid item size={{ xs: 12, sm: 6 }}>
              <CustomSelect
                label="Product Category"
                value={formData.category}
                onChange={(e) => handleInputChange("category", e.target.value)}
                error={!!errors.category}
                helperText={errors.category}
                fullWidth
              >
                <MenuItem value="">Select Category</MenuItem>
                {categories.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat}
                  </MenuItem>
                ))}
              </CustomSelect>
            </Grid>
          </Grid>

          {/* Description */}
          <TextInput
            showLabel="Flavor Description"
            placeholder="Describe the flavor profile, taste, and characteristics..."
            multiline
            rows={4}
            value={formData.description}
            onChange={(e) => handleInputChange("description", e.target.value)}
            error={!!errors.description}
            helperText={errors.description}
            fullWidth
          />

          {/* Status */}
          <CustomSelect
            label="Availability Status"
            value={formData.isActive}
            onChange={(e) => handleInputChange("isActive", e.target.value)}
            fullWidth
          >
            <MenuItem value={true}>Active (Available)</MenuItem>
            <MenuItem value={false}>Inactive (Not Available)</MenuItem>
          </CustomSelect>

          {/* Divider */}
          <Divider sx={{ my: 1 }} />

          {/* Info Box */}
          <Box
            sx={{
              p: 2,
              bgcolor: "#f8f9fa",
              borderRadius: 2,
              border: "1px solid #e9ecef",
            }}
          >
            <Typography
              variant="body2"
              sx={{ color: "#495057", fontSize: "13px", lineHeight: 1.5 }}
            >
              <strong>Note:</strong> Flavors help categorize your food items and 
              make it easier for customers to find their preferred taste. Make sure 
              to provide clear descriptions that accurately represent the flavor profile.
            </Typography>
          </Box>

          {/* Errors */}
          {Object.keys(errors).length > 0 && (
            <Alert severity="error" sx={{ mt: 2 }}>
              Please fix the errors above before saving.
            </Alert>
          )}
        </Box>
      </DialogContent>

      {/* Actions */}
      <DialogActions sx={{ p: 3, pt: 1 }}>
        <CustomButton
          btnLabel="Cancel"
          handlePressBtn={onClose}
          variant="outlined"
          width="120px"
          height="40px"
        />
        <CustomButton
          btnLabel={
            isLoading
              ? "Saving..."
              : isEditMode
              ? "Update Flavor"
              : "Add Flavor"
          }
          handlePressBtn={handleSave}
          disabled={isLoading}
          variant="authbutton"
          width="140px"
          height="40px"
        />
      </DialogActions>
    </Dialog>
  );
};

export default AddEditFlavorDialog;
