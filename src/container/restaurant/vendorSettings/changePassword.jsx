import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Grid,
  Box,
} from "@mui/material";
import { Lock as LockIcon } from "@mui/icons-material";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import { restaurantChangePassword } from "../../../api/Modules/vendorFn";
import { enqueueSnackbar } from "notistack";

const ChangePasswordDialog = ({ open, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [showPasswords, setShowPasswords] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  // Reset form when dialog opens/closes
  React.useEffect(() => {
    if (!open) {
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setErrors({});
    }
  }, [open]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.currentPassword.trim()) {
      newErrors.currentPassword = "Current password is required";
    }

    if (!formData.newPassword.trim()) {
      newErrors.newPassword = "New password is required";
    } else if (formData.newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters long";
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Please confirm your new password";
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (formData.currentPassword === formData.newPassword) {
      newErrors.newPassword =
        "New password must be different from current password";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      enqueueSnackbar("Please fix the errors before submitting", {
        variant: "error",
      });
      return;
    }

    setLoading(true);
    try {
      const payload = {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      };

      const response = await restaurantChangePassword(payload);

      if (response?.status === 200 || response?.status === 201) {
        enqueueSnackbar(
          response?.data?.message || "Password changed successfully",
          {
            variant: "success",
          }
        );

        // Reset form
        setFormData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });

        // Close dialog
        onClose();
      } else {
        enqueueSnackbar(
          response?.data?.message || "Failed to change password",
          {
            variant: "error",
          }
        );
      }
    } catch (error) {
      console.error("Error changing password:", error);
      const errorMessage =
        error?.response?.data?.message ||
        "An error occurred while changing password";
      enqueueSnackbar(errorMessage, {
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          p: 1,
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <LockIcon sx={{ mr: 2, color: "#BE1E2D" }} />
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            Change Password
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ mt: 1, color: "#666" }}>
          Update your password to keep your account secure
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        <Grid container spacing={3}>
          <Grid item size={{ xs: 12 }}>
            <TextInput
              showLabel="Current Password"
              placeholder="Enter your current password"
              type="password"
              value={formData.currentPassword}
              onChange={(e) =>
                handleInputChange("currentPassword", e.target.value)
              }
              showPassIcon={true}
              error={!!errors.currentPassword}
              helperText={errors.currentPassword}
              InputStartIcon={<LockIcon />}
            />
          </Grid>

          <Grid item size={{ xs: 12 }}>
            <TextInput
              showLabel="New Password"
              placeholder="Enter your new password"
              type="password"
              value={formData.newPassword}
              onChange={(e) => handleInputChange("newPassword", e.target.value)}
              showPassIcon={true}
              error={!!errors.newPassword}
              helperText={errors.newPassword}
              InputStartIcon={<LockIcon />}
            />
          </Grid>

          <Grid item size={{ xs: 12 }}>
            <TextInput
              showLabel="Confirm New Password"
              placeholder="Confirm your new password"
              type="password"
              value={formData.confirmPassword}
              onChange={(e) =>
                handleInputChange("confirmPassword", e.target.value)
              }
              showPassIcon={true}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword}
              InputStartIcon={<LockIcon />}
            />
          </Grid>
        </Grid>

        {/* Password Requirements */}
        {/* <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
            Password Requirements:
          </Typography>
          <Box component="ul" sx={{ pl: 2, m: 0 }}>
            <Typography component="li" variant="body2" sx={{ mb: 0.5 }}>
              At least 6 characters long
            </Typography>
            <Typography component="li" variant="body2" sx={{ mb: 0.5 }}>
              Different from your current password
            </Typography>
            <Typography component="li" variant="body2">
              Use a combination of letters, numbers, and symbols for better security
            </Typography>
          </Box>
        </Box> */}
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 1 }}>
        <CustomButton
          btnLabel="Cancel"
          variant="customOutlined"
          width="120px"
          btnTextColor={"#374151"}
          handlePressBtn={handleClose}
          disabled={loading}
        />
        <CustomButton
          btnLabel={loading ? "Changing..." : "Change Password"}
          variant="authbutton"
          width="180px"
          height="45px"
          disabled={loading}
          handlePressBtn={handleSubmit}
        />
      </DialogActions>
    </Dialog>
  );
};

export default ChangePasswordDialog;
