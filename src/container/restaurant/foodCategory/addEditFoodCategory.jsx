import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Avatar,
  Alert,
  IconButton,
  Grid,
  MenuItem,
} from "@mui/material";
import { X, Image as ImageIcon, FileText } from "lucide-react";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import CustomSelect from "../../../components/customSelect";

const AddEditFoodCategoryDialog = ({
  open,
  onClose,
  category,
  isEditMode,
  onSave,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "Active",
    image: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Form initialize
  useEffect(() => {
    setFormData(
      category && isEditMode
        ? { ...category }
        : { name: "", description: "", status: "Active", image: "" }
    );
    setErrors({});
  }, [category, isEditMode, open]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Category name is required";
    if (!formData.description.trim())
      newErrors.description = "Description is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;
    setIsLoading(true);
    try {
      const dataToSave = {
        ...formData,
        ...(isEditMode && category ? { id: category.id } : {}),
      };
      await onSave?.(dataToSave);
      onClose();
    } catch (e) {
      console.error("Error saving:", e);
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
            <ImageIcon size={20} />
          </Avatar>
          <Typography fontWeight={600} color="white">
            {isEditMode
              ? `Edit Category: ${category?.name}`
              : "Add New Food Category"}
          </Typography>
        </Box>
        <IconButton onClick={onClose} sx={{ color: "white" }}>
          <X size={20} />
        </IconButton>
      </DialogTitle>

      {/* Content */}
      <DialogContent sx={{ pt: 3 }}>
        <Box display="flex" flexDirection="column" gap={3} mt={2}>
          {/* Category Info */}
          <Grid container spacing={2}>
            <Grid item size={{ xs: 12, sm: 12 }}>
              {/* Image Upload */}
              <Box sx={{ textAlign: "center" }}>
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  id="category-image"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = () =>
                        handleInputChange("image", reader.result);
                      reader.readAsDataURL(file);
                    }
                  }}
                />
                <label htmlFor="category-image" style={{ cursor: "pointer" }}>
                  {formData.image ? (
                    <Avatar
                      src={formData.image}
                      sx={{
                        width: 80,
                        height: 80,
                        margin: "auto",
                        border: "2px solid #ddd",
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        width: 80,
                        height: 80,
                        margin: "auto",
                        border: "2px dashed #bbb",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <ImageIcon size={28} color="#666" />
                    </Box>
                  )}
                </label>
                <Typography variant="caption" color="textSecondary">
                  Upload Image
                </Typography>
              </Box>
            </Grid>

            <Grid item size={{ xs: 12, sm: 12 }}>
              <TextInput
                showLabel="Category Name"
                placeholder="e.g., Biryani, Pizza"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                InputStartIcon={<FileText size={18} color="#666" />}
                error={!!errors.name}
                helperText={errors.name}
              />
            </Grid>
          </Grid>

          {/* Description */}
          <TextInput
            showLabel="Description"
            placeholder="Enter category description"
            multiline
            rows={5}
            value={formData.description}
            onChange={(e) => handleInputChange("description", e.target.value)}
            // InputStartIcon={<FileText size={18} color="#666" />}
            error={!!errors.description}
            helperText={errors.description}
          />

          {/* Status */}
          <CustomSelect
            label="Status"
            value={formData.status}
            onChange={(e) => handleInputChange("status", e.target.value)}
          >
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </CustomSelect>

          {/* Errors */}
          {Object.keys(errors).length > 0 && (
            <Alert severity="error">Please fix errors before saving.</Alert>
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
              ? "Update Category"
              : "Add Category"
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

export default AddEditFoodCategoryDialog;
