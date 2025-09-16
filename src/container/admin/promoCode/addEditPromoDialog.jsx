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
  FormControlLabel,
  Switch,
} from "@mui/material";
import {
  X,
  Tag,
  Percent,
  DollarSign,
  Calendar,
  Users,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import { useSnackbar } from "notistack";
import { format } from "date-fns";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import CustomSelect from "../../../components/customSelect";
import CustomSwitch from "../../../components/switch";
import CustomDateCalendar from "../../../components/dateCalendar";
import {
  createPromoCode,
  updatePromo,
} from "../../../api/Modules/admin/promoCodeFn";

const AddEditPromoDialog = ({ open, onClose, promo, isEditMode, onSave }) => {
  const { enqueueSnackbar } = useSnackbar();
  
  const [formData, setFormData] = useState({
    code: "",
    discountType: "percentage",
    discountValue: "",
    maxDiscount: "",
    expiryDate: "",
    usageLimit: 1,
    isActive: true,
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Form initialize
  useEffect(() => {
    if (promo && isEditMode) {
      setFormData({
        code: promo.code || "",
        discountType: promo.discountType || "percentage",
        discountValue: promo.discountValue || "",
        maxDiscount: promo.maxDiscount || "",
        expiryDate: promo.expiryDate ? promo.expiryDate.split('T')[0] : "",
        usageLimit: promo.usageLimit || 1,
        isActive: promo.isActive !== undefined ? promo.isActive : true,
      });
    } else {
      setFormData({
        code: "",
        discountType: "percentage",
        discountValue: "",
        maxDiscount: "",
        expiryDate: "",
        usageLimit: 1,
        isActive: true,
      });
    }
    setErrors({});
  }, [promo, isEditMode, open]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};

    // Basic validation
    if (!formData.code.trim()) {
      newErrors.code = "Promo code is required";
    } else if (!/^[A-Z0-9]+$/.test(formData.code)) {
      newErrors.code =
        "Promo code should contain only uppercase letters and numbers";
    }

    if (!formData.discountValue || formData.discountValue <= 0) {
      newErrors.discountValue = "Enter valid discount value";
    } else if (
      formData.discountType === "percentage" &&
      formData.discountValue > 100
    ) {
      newErrors.discountValue = "Percentage cannot exceed 100%";
    }

    if (formData.maxDiscount && formData.maxDiscount <= 0) {
      newErrors.maxDiscount = "Maximum discount must be greater than 0";
    }

    if (!formData.usageLimit || formData.usageLimit <= 0) {
      newErrors.usageLimit = "Enter valid usage limit";
    }

    if (!formData.expiryDate) {
      newErrors.expiryDate = "Expiry date is required";
    } else if (new Date(formData.expiryDate) <= new Date()) {
      newErrors.expiryDate = "Expiry date must be in the future";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;
    setIsLoading(true);

    try {
      const dataToSave = {
        code: formData.code.toUpperCase(),
        discountType: formData.discountType,
        discountValue: parseFloat(formData.discountValue),
        maxDiscount: formData.maxDiscount ? parseFloat(formData.maxDiscount) : null,
        expiryDate: new Date(formData.expiryDate).toISOString(),
        usageLimit: parseInt(formData.usageLimit),
        isActive: formData.isActive,
      };

      let response;
      if (isEditMode) {
        response = await updatePromo(promo._id, dataToSave);
      } else {
        response = await createPromoCode(dataToSave);
      }

      if (response?.status === 200 || response?.status === 201) {
        enqueueSnackbar(
          isEditMode
            ? "Promo code updated successfully"
            : "Promo code created successfully",
          { variant: "success" }
        );
        onSave?.(); // Refresh the list
        onClose();
      } else {
        enqueueSnackbar(response?.data?.message || "Operation failed", {
          variant: "error",
        });
      }
    } catch (error) {
      console.error("Error saving promo code:", error);
      enqueueSnackbar("Something went wrong!", { variant: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  const generatePromoCode = () => {
    const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    handleInputChange("code", `PROMO${randomCode}`);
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
            <Tag size={20} />
          </Avatar>
          <Typography fontWeight={600} color="white">
            {isEditMode ? `Edit Promo: ${promo?.code}` : "Add New Promo Code"}
          </Typography>
        </Box>
        <IconButton onClick={onClose} sx={{ color: "white" }}>
          <X size={20} />
        </IconButton>
      </DialogTitle>

      {/* Content */}
      <DialogContent sx={{ pt: 3 }}>
        <Box display="flex" flexDirection="column" gap={3} mt={2}>
          {/* Basic Information */}
          <Box>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Promo Code Information
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Box sx={{ display: "flex", gap: 1, alignItems: "end" }}>
                  <TextInput
                    showLabel="Promo Code"
                    placeholder="e.g., WELCOME50"
                    value={formData.code}
                    onChange={(e) =>
                      handleInputChange("code", e.target.value.toUpperCase())
                    }
                    InputStartIcon={<Tag size={18} color="#666" />}
                    error={!!errors.code}
                    helperText={errors.code}
                    sx={{ flex: 1 }}
                  />
                  <CustomButton
                    btnLabel="Generate"
                    handlePressBtn={generatePromoCode}
                    variant="outlined"
                    height="40px"
                    width="100px"
                  />
                </Box>
              </Grid>
            </Grid>
          </Box>

          <Divider />

          {/* Discount Configuration */}
          <Box>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Discount Configuration
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <Typography
                  variant="body2"
                  color="#000"
                  fontWeight={500}
                  mb={1.5}
                >
                  Discount Type
                </Typography>
                <CustomSelect
                  showLabel="Discount Type"
                  value={formData.discountType}
                  onChange={(e) =>
                    handleInputChange("discountType", e.target.value)
                  }
                  icon={<Percent size={18} color="#666" />}
                >
                  <MenuItem value="percentage">Percentage (%)</MenuItem>
                  <MenuItem value="fixed">Fixed Amount (PKR)</MenuItem>
                </CustomSelect>
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextInput
                  showLabel={`Discount Value ${
                    formData.discountType === "percentage" ? "(%)" : "(PKR)"
                  }`}
                  type="number"
                  placeholder={
                    formData.discountType === "percentage" ? "50" : "100"
                  }
                  value={formData.discountValue}
                  onChange={(e) =>
                    handleInputChange("discountValue", e.target.value)
                  }
                  InputStartIcon={
                    formData.discountType === "percentage" ? (
                      <Percent size={18} color="#666" />
                    ) : (
                      <DollarSign size={18} color="#666" />
                    )
                  }
                  error={!!errors.discountValue}
                  helperText={errors.discountValue}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextInput
                  showLabel="Maximum Discount (PKR)"
                  type="number"
                  placeholder="200 (Optional)"
                  value={formData.maxDiscount}
                  onChange={(e) =>
                    handleInputChange("maxDiscount", e.target.value)
                  }
                  InputStartIcon={<TrendingUp size={18} color="#666" />}
                  error={!!errors.maxDiscount}
                  helperText={
                    errors.maxDiscount || "Optional: Leave empty for no limit"
                  }
                />
              </Grid>
            </Grid>
          </Box>

          <Divider />

          {/* Usage & Validity */}
          <Box>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Usage & Validity
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextInput
                  showLabel="Usage Limit"
                  type="number"
                  placeholder="1000"
                  value={formData.usageLimit}
                  onChange={(e) =>
                    handleInputChange("usageLimit", e.target.value)
                  }
                  InputStartIcon={<Users size={18} color="#666" />}
                  error={!!errors.usageLimit}
                  helperText={errors.usageLimit}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <CustomDateCalendar
                  label="Expiry Date"
                  placeholder="Select expiry date"
                  value={formData.expiryDate}
                  onChange={(date) => {
                    const dateString = date ? format(date, "yyyy-MM-dd") : "";
                    handleInputChange("expiryDate", dateString);
                  }}
                  error={!!errors.expiryDate}
                  helperText={errors.expiryDate}
                  minDate={new Date()}
                />
              </Grid>
            </Grid>
          </Box>

          {/* Status Toggle */}
          <Box>
            <Typography variant="body2" color="#000" fontWeight={500} mb={1.5}>
              Status
            </Typography>
            <CustomSwitch
              checked={formData.isActive}
              onChange={(e) => handleInputChange("isActive", e.target.checked)}
            />
          </Box>

          {/* Errors */}
          {Object.keys(errors).length > 0 && (
            <Alert severity="error">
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
            isLoading ? "Saving..." : isEditMode ? "Update Promo" : "Add Promo"
          }
          handlePressBtn={handleSave}
          disabled={isLoading}
          variant="authbutton"
          width="150px"
          height="40px"
        />
      </DialogActions>
    </Dialog>
  );
};

export default AddEditPromoDialog;
