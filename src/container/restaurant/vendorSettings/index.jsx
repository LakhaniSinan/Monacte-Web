import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Avatar,
} from "@mui/material";
import {
  Store as StoreIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  LocationOn as LocationIcon,
  CloudUpload as UploadIcon,
  Business as BusinessIcon,
  Description as DocumentIcon,
} from "@mui/icons-material";
import TextInput from "../../../components/textInput";
import CustomButton from "../../../components/customButton";
import {
  restaurantProfile,
  restaurantUpdateProfile,
} from "../../../api/Modules/vendorFn";
import useUserStore from "../../../zustand/useUserStore";
import { enqueueSnackbar } from "notistack";
import { useCloudinaryUpload } from "../../../utils/cloudinaryUtils";
import ChangePasswordDialog from "./changePassword";

const VendorSettings = () => {
  const [vendorData, setVendorData] = useState({
    restaurantName: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    lat: "",
    lng: "",
    image: "",
    foodLicense: "",
  });
  const { user } = useUserStore();
  console.log(user, "User");

  const [loading, setLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);

  // Use Cloudinary upload hook
  const cloudinaryUpload = useCloudinaryUpload({
    folder: "vendor-settings",
    autoUpload: true,
    showNotifications: true,
  });

  useEffect(() => {
    fetchRestaurantProfile();
  }, []);

  const fetchRestaurantProfile = async () => {
    try {
      setProfileLoading(true);
      const response = await restaurantProfile();
      if (response?.status === 200 || response?.status === 201) {
        setVendorData({
          restaurantName: response.data.data.restaurantName || "",
          firstName: response.data.data.firstName || "",
          lastName: response.data.data.lastName || "",
          email: response.data.data.email || "",
          phone: response.data.data.phone || "",
          address: response.data.data.address || "",
          lat: response.data.data.lat || "",
          lng: response.data.data.lng || "",
          image: response.data.data.image || "",
          foodLicense: response.data.data.foodLicense || "",
        });

        // Set existing image URLs
        cloudinaryUpload.setInitialUrls({
          logo: response.data.data.image || "",
          foodLicense: response.data.data.foodLicense || "",
          businessLicense: response.data.data.businessLicense || "",
        });
        // enqueueSnackbar(response?.data?.message, {
        //   variant: "success",
        // });
      } else {
        enqueueSnackbar(response?.data?.message, {
          variant: "warning",
        });
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setProfileLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setVendorData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFileUpload = async (event, type) => {
    await cloudinaryUpload.handleFileChange(event, type, type);
  };

  const removeImage = (type) => {
    cloudinaryUpload.removeFile(type);
    setVendorData((prev) => ({ ...prev, [type]: "" }));
  };

  const triggerFileInput = (inputId) => {
    const input = document.getElementById(inputId);
    if (input) {
      input.click();
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      // Prepare payload with updated image URLs
      const payload = {
        ...vendorData,
        image: cloudinaryUpload.urls.logo || vendorData.image,
        foodLicense:
          cloudinaryUpload.urls.foodLicense || vendorData.foodLicense,
        businessLicense:
          cloudinaryUpload.urls.businessLicense || vendorData.businessLicense,
      };

      console.log("Saving profile with payload:", payload);
      const response = await restaurantUpdateProfile(payload);

      if (response?.status === 200 || response?.status === 201) {
        enqueueSnackbar(response?.data?.message, {
          variant: "success",
        });
        // Refresh profile data
        await fetchRestaurantProfile();
      } else {
        enqueueSnackbar(response?.data?.message, {
          variant: "warning",
        });
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      const errorMessage = error?.response?.data?.message;
      enqueueSnackbar(errorMessage, {
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: "auto" }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Vendor Settings
      </Typography>
      <Typography variant="body1" sx={{ mb: 4 }}>
        Update your restaurant details and complete your profile
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 2,
          mb: 3,
        }}
      >
        <CustomButton
          btnLabel="Change Password"
          variant="authbutton"
          handlePressBtn={() => setChangePasswordOpen(true)}
          width="200px"
          height="50px"
        
        />
      </Box>

      {/* Store Information */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <StoreIcon sx={{ mr: 2 }} />
            <Typography variant="h6">Store Information</Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid item size={{ xs: 12, md: 6 }}>
              <Box sx={{ textAlign: "center" }}>
                <Box sx={{ position: "relative", display: "inline-block" }}>
                  <Avatar
                    src={
                      cloudinaryUpload.urls.logo ||
                      cloudinaryUpload.previews.logo
                    }
                    sx={{ width: 120, height: 120, mx: "auto", mb: 2 }}
                  >
                    <StoreIcon sx={{ fontSize: 60 }} />
                  </Avatar>
                  {cloudinaryUpload.urls.logo && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: 0,
                        right: 0,
                        backgroundColor: "red",
                        borderRadius: "50%",
                        width: 24,
                        height: 24,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        color: "white",
                        fontSize: "14px",
                      }}
                      onClick={() => removeImage("logo")}
                    >
                      ×
                    </Box>
                  )}
                </Box>
                <input
                  accept="image/*"
                  style={{ display: "none" }}
                  id="logo-upload"
                  type="file"
                  onChange={(e) => handleFileUpload(e, "logo")}
                  disabled={cloudinaryUpload.uploading.logo}
                />
                <CustomButton
                  btnLabel={
                    cloudinaryUpload.uploading.logo
                      ? "Uploading..."
                      : "Upload Logo"
                  }
                  variant="authbutton"
                  startIcon={<UploadIcon />}
                  disabled={cloudinaryUpload.uploading.logo}
                  handlePressBtn={() => triggerFileInput("logo-upload")}
                />
              </Box>
            </Grid>

            <Grid item size={{ xs: 12, md: 6 }}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <TextInput
                  showLabel="Restaurant Name"
                  placeholder="Your Restaurant Name"
                  value={vendorData.restaurantName}
                  onChange={(e) =>
                    handleInputChange("restaurantName", e.target.value)
                  }
                />
                <TextInput
                  showLabel="First Name"
                  placeholder="Your First Name"
                  value={vendorData.firstName}
                  onChange={(e) =>
                    handleInputChange("firstName", e.target.value)
                  }
                />
                <TextInput
                  showLabel="Last Name"
                  placeholder="Your Last Name"
                  value={vendorData.lastName}
                  onChange={(e) =>
                    handleInputChange("lastName", e.target.value)
                  }
                />
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <PhoneIcon sx={{ mr: 2 }} />
            <Typography variant="h6">Contact Information</Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid item size={{ xs: 12, md: 6 }}>
              <TextInput
                showLabel="Phone Number"
                placeholder="Your Phone Number"
                InputStartIcon={<PhoneIcon />}
                value={vendorData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
              />
            </Grid>
            <Grid item size={{ xs: 12, md: 6 }}>
              <TextInput
                showLabel="Email Address"
                placeholder="Your Email Address"
                InputStartIcon={<EmailIcon />}
                type="email"
                value={vendorData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
              />
            </Grid>
            <Grid item size={{ xs: 12 }}>
              <TextInput
                showLabel="Address"
                placeholder="Your Complete Address"
                InputStartIcon={<LocationIcon />}
                multiline
                rows={2}
                value={vendorData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
              />
            </Grid>
            <Grid item size={{ xs: 12, md: 6 }}>
              <TextInput
                showLabel="Latitude"
                placeholder="Latitude"
                value={vendorData.lat}
                onChange={(e) => handleInputChange("lat", e.target.value)}
              />
            </Grid>
            <Grid item size={{ xs: 12, md: 6 }}>
              <TextInput
                showLabel="Longitude"
                placeholder="Longitude"
                value={vendorData.lng}
                onChange={(e) => handleInputChange("lng", e.target.value)}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Document Upload */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <DocumentIcon sx={{ mr: 2 }} />
            <Typography variant="h6">Required Documents</Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid item size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  textAlign: "center",
                  p: 2,
                  border: "2px dashed #ddd",
                  borderRadius: 2,
                  position: "relative",
                }}
              >
                {cloudinaryUpload.urls.foodLicense && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: 5,
                      right: 5,
                      backgroundColor: "red",
                      borderRadius: "50%",
                      width: 24,
                      height: 24,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      color: "white",
                      fontSize: "14px",
                      zIndex: 1,
                    }}
                    onClick={() => removeImage("foodLicense")}
                  >
                    ×
                  </Box>
                )}
                {cloudinaryUpload.urls.foodLicense ? (
                  <Box sx={{ mb: 2 }}>
                    <img
                      src={cloudinaryUpload.urls.foodLicense}
                      alt="Food License"
                      style={{
                        width: "100%",
                        maxHeight: "150px",
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />
                  </Box>
                ) : (
                  <DocumentIcon sx={{ fontSize: 40, mb: 1 }} />
                )}
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Food License
                </Typography>
                <input
                  accept=".pdf,.jpg,.jpeg,.png"
                  style={{ display: "none" }}
                  id="food-license"
                  type="file"
                  onChange={(e) => handleFileUpload(e, "foodLicense")}
                  disabled={cloudinaryUpload.uploading.foodLicense}
                />
                <CustomButton
                  btnLabel={
                    cloudinaryUpload.uploading.foodLicense
                      ? "Uploading..."
                      : "Upload"
                  }
                  btnBgColor={
                    cloudinaryUpload.urls.foodLicense ? "#4CAF50" : undefined
                  }
                  startIcon={<UploadIcon />}
                  disabled={cloudinaryUpload.uploading.foodLicense}
                  handlePressBtn={() => triggerFileInput("food-license")}
                />
              </Box>
            </Grid>

            <Grid item size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  textAlign: "center",
                  p: 2,
                  border: "2px dashed #ddd",
                  borderRadius: 2,
                  position: "relative",
                }}
              >
                {cloudinaryUpload.urls.businessLicense && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: 5,
                      right: 5,
                      backgroundColor: "red",
                      borderRadius: "50%",
                      width: 24,
                      height: 24,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      color: "white",
                      fontSize: "14px",
                      zIndex: 1,
                    }}
                    onClick={() => removeImage("businessLicense")}
                  >
                    ×
                  </Box>
                )}
                {cloudinaryUpload.urls.businessLicense ? (
                  <Box sx={{ mb: 2 }}>
                    <img
                      src={cloudinaryUpload.urls.businessLicense}
                      alt="Business License"
                      style={{
                        width: "100%",
                        maxHeight: "150px",
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />
                  </Box>
                ) : (
                  <BusinessIcon sx={{ fontSize: 40, mb: 1 }} />
                )}
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Business License
                </Typography>
                <input
                  accept=".pdf,.jpg,.jpeg,.png"
                  style={{ display: "none" }}
                  id="business-license"
                  type="file"
                  onChange={(e) => handleFileUpload(e, "businessLicense")}
                  disabled={cloudinaryUpload.uploading.businessLicense}
                />
                <CustomButton
                  btnLabel={
                    cloudinaryUpload.uploading.businessLicense
                      ? "Uploading..."
                      : "Upload"
                  }
                  btnBgColor={
                    cloudinaryUpload.urls.businessLicense
                      ? "#4CAF50"
                      : undefined
                  }
                  startIcon={<UploadIcon />}
                  disabled={cloudinaryUpload.uploading.businessLicense}
                  handlePressBtn={() => triggerFileInput("business-license")}
                />
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Save Button */}
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <CustomButton
          btnLabel={loading ? "Saving..." : "Save Settings"}
          variant="authbutton"
          width="200px"
          height="50px"
          disabled={loading}
          handlePressBtn={handleSave}
        />
      </Box>

      {/* Change Password Dialog */}
      <ChangePasswordDialog
        open={changePasswordOpen}
        onClose={() => setChangePasswordOpen(false)}
      />
    </Box>
  );
};

export default VendorSettings;
