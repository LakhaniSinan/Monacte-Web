import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Avatar,
  IconButton,
  Grid,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import { X, Image as ImageIcon, FileText } from "lucide-react";
import { useSnackbar } from "notistack";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import CustomSelect from "../../../components/customSelect";
import { uploadToCloudinary } from "../../../api/Modules/claudinary";

const AddEditFoodCategoryDialog = ({
  open,
  onClose,
  category,
  isEditMode,
  onSave,
}) => {
  const { enqueueSnackbar } = useSnackbar();
  
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "Active",
    image: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  // Form initialize
  useEffect(() => {
    setFormData(
      category && isEditMode
        ? { ...category }
        : { name: "", description: "", status: "Active", image: "" }
    );
    setErrors({});
    setSelectedFile(null);
  }, [category, isEditMode, open]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  // Handle image upload to Cloudinary
  const handleImageUpload = async (file) => {
    if (!file) return;

    setIsUploading(true);
    try {
      const result = await uploadToCloudinary(file, "food-categories");
      if (result.success) {
        handleInputChange("image", result.url);
        setSelectedFile(file);
        enqueueSnackbar("Image uploaded successfully!", { variant: "success" });
      } else {
        const errorMsg = result.error || "Upload failed";
        setErrors((prev) => ({ ...prev, image: errorMsg }));
        enqueueSnackbar(errorMsg, { variant: "error" });
      }
    } catch (error) {
      console.error("Upload error:", error);
      const errorMsg = "Upload failed";
      setErrors((prev) => ({ ...prev, image: errorMsg }));
      enqueueSnackbar(errorMsg, { variant: "error" });
    } finally {
      setIsUploading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Category name is required";
    if (!formData.description.trim())
      newErrors.description = "Description is required";
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length > 0) {
      enqueueSnackbar("Please fix the validation errors", { variant: "error" });
    }
    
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
      const success = await onSave?.(dataToSave);
      if (success) {
        onClose();
      }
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
                      // Validate file size (max 5MB)
                      if (file.size > 5 * 1024 * 1024) {
                        setErrors((prev) => ({ ...prev, image: "File size must be less than 5MB" }));
                        return;
                      }
                      // Validate file type
                      if (!file.type.startsWith('image/')) {
                        setErrors((prev) => ({ ...prev, image: "Please select a valid image file" }));
                        return;
                      }
                      handleImageUpload(file);
                    }
                  }}
                  disabled={isUploading}
                />
                <label htmlFor="category-image" style={{ cursor: isUploading ? "not-allowed" : "pointer" }}>
                  {formData.image ? (
                    <Box sx={{ position: "relative" }}>
                      <Avatar
                        src={formData.image}
                        sx={{
                          width: 80,
                          height: 80,
                          margin: "auto",
                          border: "2px solid #ddd",
                        }}
                      />
                      {isUploading && (
                        <Box
                          sx={{
                            position: "absolute",
                            top: 0,
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: 80,
                            height: 80,
                            borderRadius: "50%",
                            backgroundColor: "rgba(0,0,0,0.5)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <CircularProgress size={24} sx={{ color: "white" }} />
                        </Box>
                      )}
                    </Box>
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
                        opacity: isUploading ? 0.5 : 1,
                      }}
                    >
                      {isUploading ? (
                        <CircularProgress size={24} />
                      ) : (
                        <ImageIcon size={28} color="#666" />
                      )}
                    </Box>
                  )}
                </label>
                <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: "block" }}>
                  {isUploading ? "Uploading..." : "Upload Image"}
                </Typography>
                {errors.image && (
                  <Typography variant="caption" color="error" sx={{ mt: 1, display: "block" }}>
                    {errors.image}
                  </Typography>
                )}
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
          disabled={isLoading || isUploading}
          variant="authbutton"
          width="140px"
          height="40px"
        />
      </DialogActions>
    </Dialog>
  );
};

export default AddEditFoodCategoryDialog;
