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
} from "@mui/material";
import { X, Car, DollarSign, Image as ImageIcon } from "lucide-react";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";

const AddEditFareDialog = ({ open, onClose, fare, isEditMode, onSave }) => {
  const [formData, setFormData] = useState({
    name: "",
    baseFare: "",
    perKilometer: "",
    image: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Form initialize
  useEffect(() => {
    setFormData(
      fare && isEditMode
        ? { ...fare }
        : { name: "", baseFare: "", perKilometer: "", image: "" }
    );
    setErrors({});
  }, [fare, isEditMode, open]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Vehicle name is required";
    if (!formData.baseFare || formData.baseFare <= 0)
      newErrors.baseFare = "Enter valid base fare";
    if (!formData.perKilometer || formData.perKilometer <= 0)
      newErrors.perKilometer = "Enter valid per km rate";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;
    setIsLoading(true);
    try {
      const dataToSave = {
        ...formData,
        baseFare: parseFloat(formData.baseFare),
        perKilometer: parseFloat(formData.perKilometer),
        ...(isEditMode && fare ? { id: fare.id } : {}),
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
          background: "linear-gradient(135deg,#d00303,#51040e)",
          color: "white",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar sx={{ bgcolor: "rgba(255,255,255,0.2)" }}>
            <Car size={20} />
          </Avatar>
          <Typography fontWeight={600} color="white">
            {isEditMode ? `Edit Fare: ${fare?.name}` : "Add New Vehicle Fare"}
          </Typography>
        </Box>
        <IconButton onClick={onClose} sx={{ color: "white" }}>
          <X size={20} />
        </IconButton>
      </DialogTitle>

      {/* Content */}
      <DialogContent sx={{ pt: 3 }}>
        <Box display="flex" flexDirection="column" gap={3} mt={2}>
          {/* Vehicle Info */}
          <Box>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Vehicle Information
            </Typography>
            <Grid container spacing={2}>
              <Grid item size={{ xs: 12, sm: 6 }}>
                {/* Image Upload with Preview */}
                <Box sx={{ textAlign: "center" }}>
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    id="vehicle-image"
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
                  <label htmlFor="vehicle-image" style={{ cursor: "pointer" }}>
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
              <Grid item size={{ xs: 12, sm: 6 }}>
                <TextInput
                  showLabel="Vehicle Name"
                  placeholder="e.g., Bike, Car"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  InputStartIcon={<Car size={18} color="#666" />}
                  error={!!errors.name}
                  helperText={errors.name}
                />
              </Grid>
            </Grid>
          </Box>

          <Divider />

          {/* Fare Info */}
          <Box>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Fare Information
            </Typography>
            <Grid container spacing={2}>
              <Grid item size={{ xs: 12, sm: 6 }}>
                <TextInput
                  showLabel="Base Fare (PKR)"
                  type="number"
                  placeholder="80"
                  value={formData.baseFare}
                  onChange={(e) =>
                    handleInputChange("baseFare", e.target.value)
                  }
                  InputStartIcon={<DollarSign size={18} color="#666" />}
                  error={!!errors.baseFare}
                  helperText={errors.baseFare}
                />
              </Grid>
              <Grid item size={{ xs: 12, sm: 6 }}>
                <TextInput
                  showLabel="Per Kilometer Rate (PKR)"
                  type="number"
                  placeholder="35"
                  value={formData.perKilometer}
                  onChange={(e) =>
                    handleInputChange("perKilometer", e.target.value)
                  }
                  InputStartIcon={<DollarSign size={18} color="#666" />}
                  error={!!errors.perKilometer}
                  helperText={errors.perKilometer}
                />
              </Grid>
            </Grid>
          </Box>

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
            isLoading ? "Saving..." : isEditMode ? "Update Fare" : "Add Fare"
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

export default AddEditFareDialog;
