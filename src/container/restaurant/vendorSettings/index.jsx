import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Avatar,
  Alert,
  Snackbar,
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

const VendorSettings = () => {
  const [vendorData, setVendorData] = useState({
    storeName: "",
    storeDescription: "",
    contactNumber: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
  });

  const [logo, setLogo] = useState(null);
  const [documents, setDocuments] = useState({
    businessLicense: null,
    foodLicense: null,
    taxCertificate: null,
  });
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleInputChange = (field, value) => {
    setVendorData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLogoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setLogo(file);
    }
  };

  const handleDocumentUpload = (documentType, event) => {
    const file = event.target.files[0];
    if (file) {
      setDocuments((prev) => ({
        ...prev,
        [documentType]: file,
      }));
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      // Yahan API call hogi to save vendor data
      console.log("Vendor Data:", vendorData);
      console.log("Logo:", logo);
      console.log("Documents:", documents);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      setSnackbar({
        open: true,
        message: "Vendor settings successfully update ho gaye!",
        severity: "success",
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: "Error occurred while updating settings",
        severity: "error",
      });
    }
    setLoading(false);
  };

  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: "auto" }}>
      <Typography
        variant="h4"
        sx={{ mb: 3, fontWeight: "bold", color: "primary.maintwo" }}
      >
        Vendor Settings
      </Typography>
      <Typography variant="body1" sx={{ mb: 4, color: "#666" }}>
        Update your restaurant details and complete your profile
      </Typography>

      {/* Store Information */}
      <Card sx={{ mb: 3, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <CardContent>
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <StoreIcon sx={{ mr: 2, color: "primary.maintwo" }} />
            <Typography variant="h6" fontWeight="bold">
              Store Information
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid item size={{ xs: 12, md: 6 }}>
              <Box sx={{ textAlign: "center" }}>
                <Avatar
                  src={logo ? URL.createObjectURL(logo) : ""}
                  sx={{ width: 120, height: 120, mx: "auto", mb: 2 }}
                >
                  <StoreIcon sx={{ fontSize: 60 }} />
                </Avatar>
                <input
                  accept="image/*"
                  style={{ display: "none" }}
                  id="logo-upload"
                  type="file"
                  onChange={handleLogoUpload}
                />
                <label htmlFor="logo-upload">
                  <CustomButton
                    btnLabel="Upload Logo"
                    variant="authbutton"
                    startIcon={<UploadIcon />}
                    component="span"
                  />
                </label>
              </Box>
            </Grid>

            <Grid item size={{ xs: 12, md: 6 }}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <TextInput
                  showLabel="Store Name"
                  placeholder="Your Restaurant Name"
                  value={vendorData.storeName}
                  onChange={(e) =>
                    handleInputChange("storeName", e.target.value)
                  }
                />
                <TextInput
                  showLabel="Store Description"
                  placeholder="Your Restaurant Description"
                  multiline
                  rows={3}
                  value={vendorData.storeDescription}
                  onChange={(e) =>
                    handleInputChange("storeDescription", e.target.value)
                  }
                />
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card sx={{ mb: 3, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <CardContent>
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <PhoneIcon sx={{ mr: 2, color: "primary.maintwo" }} />
            <Typography variant="h6" fontWeight="bold">
              Contact Information
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid item size={{ xs: 12, md: 6 }}>
              <TextInput
                showLabel="Contact Number"
                placeholder="Your Phone Number"
                InputStartIcon={<PhoneIcon />}
                value={vendorData.contactNumber}
                onChange={(e) =>
                  handleInputChange("contactNumber", e.target.value)
                }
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
            <Grid item size={{ xs: 12, md: 4 }}>
              <TextInput
                showLabel="City"
                placeholder="Your City"
                value={vendorData.city}
                onChange={(e) => handleInputChange("city", e.target.value)}
              />
            </Grid>
            <Grid item size={{ xs: 12, md: 4 }}>
              <TextInput
                showLabel="State"
                placeholder="Your State"
                value={vendorData.state}
                onChange={(e) => handleInputChange("state", e.target.value)}
              />
            </Grid>
            <Grid item size={{ xs: 12, md: 4 }}>
              <TextInput
                showLabel="Zip Code"
                placeholder="Your Zip Code"
                value={vendorData.zipCode}
                onChange={(e) => handleInputChange("zipCode", e.target.value)}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Document Upload */}
      <Card sx={{ mb: 3, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <CardContent>
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <DocumentIcon sx={{ mr: 2, color: "primary.maintwo" }} />
            <Typography variant="h6" fontWeight="bold">
              Required Documents
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid item size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  textAlign: "center",
                  p: 2,
                  border: "2px dashed #ddd",
                  borderRadius: 2,
                }}
              >
                <BusinessIcon
                  sx={{ fontSize: 40, color: "primary.maintwo", mb: 1 }}
                />
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Business License
                </Typography>
                <input
                  accept=".pdf,.jpg,.jpeg,.png"
                  style={{ display: "none" }}
                  id="business-license"
                  type="file"
                  onChange={(e) => handleDocumentUpload("businessLicense", e)}
                />
                <label htmlFor="business-license">
                  <CustomButton
                    btnLabel={documents.businessLicense ? "Uploaded" : "Upload"}
                    btnBgColor={
                      documents.businessLicense ? "#4CAF50" : "primary.maintwo"
                    }
                    startIcon={<UploadIcon />}
                    component="span"
                  />
                </label>
                {documents.businessLicense && (
                  <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                    {documents.businessLicense.name}
                  </Typography>
                )}
              </Box>
            </Grid>

            <Grid item size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  textAlign: "center",
                  p: 2,
                  border: "2px dashed #ddd",
                  borderRadius: 2,
                }}
              >
                <DocumentIcon
                  sx={{ fontSize: 40, color: "primary.maintwo", mb: 1 }}
                />
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Food License
                </Typography>
                <input
                  accept=".pdf,.jpg,.jpeg,.png"
                  style={{ display: "none" }}
                  id="food-license"
                  type="file"
                  onChange={(e) => handleDocumentUpload("foodLicense", e)}
                />
                <label htmlFor="food-license">
                  <CustomButton
                    btnLabel={documents.foodLicense ? "Uploaded" : "Upload"}
                    btnBgColor={
                      documents.foodLicense ? "#4CAF50" : "primary.maintwo"
                    }
                    startIcon={<UploadIcon />}
                    component="span"
                  />
                </label>
                {documents.foodLicense && (
                  <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                    {documents.foodLicense.name}
                  </Typography>
                )}
              </Box>
            </Grid>

            {/* <Grid item size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  textAlign: "center",
                  p: 2,
                  border: "2px dashed #ddd",
                  borderRadius: 2,
                }}
              >
                <DocumentIcon sx={{ fontSize: 40, color: "primary.maintwo", mb: 1 }} />
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Tax Certificate
                </Typography>
                <input
                  accept=".pdf,.jpg,.jpeg,.png"
                  style={{ display: "none" }}
                  id="tax-certificate"
                  type="file"
                  onChange={(e) => handleDocumentUpload("taxCertificate", e)}
                />
                <label htmlFor="tax-certificate">
                  <CustomButton
                    btnLabel={documents.taxCertificate ? "Uploaded" : "Upload"}
                    btnBgColor={
                      documents.taxCertificate ? "#4CAF50" : "primary.maintwo"
                    }
                    startIcon={<UploadIcon />}
                    component="span"
                  />
                </label>
                {documents.taxCertificate && (
                  <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                    {documents.taxCertificate.name}
                  </Typography>
                )}
              </Box>
            </Grid> */}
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

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default VendorSettings;
