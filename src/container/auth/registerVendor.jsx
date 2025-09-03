// Vendor Registration (responsive Grid - form: md=7, image: md=5)
import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Paper, Typography, Link, Grid, Button } from "@mui/material";
import { Store, Mail, Phone, MapPin, User, Upload, X } from "lucide-react";
import TextInput from "../../components/textInput";
import CustomButton from "../../components/customButton";
import GooglePlacesInput from "../../components/googlePlacesInput";
import { useCloudinaryUpload } from "../../utils/cloudinaryUtils";
import {
  VENDOR_REGISTRATION_RULES,
  validateField,
} from "../../utils/validationConstants";
import logo from "../../assets/logo-app.png";
import registerImage from "../../assets/restuatrents-bg-6.jpg";
import { restaurantRegister } from "../../api/Modules/vendorFn";
import { enqueueSnackbar } from "notistack";
const RegisterVendor = () => {
  const navigate = useNavigate();

  // State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    storeName: "",
    storeAddress: "",
    city: "",
    state: "",
    postalCode: "",
    coordinates: null,
    restaurantImage: null,
    licenseImage: null,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Use Cloudinary upload hook
  const cloudinaryUpload = useCloudinaryUpload({
    folder: "vendor-registration",
    autoUpload: true,
    showNotifications: true,
  });

  // Utility Functions
  const handleChange = useCallback(
    (field) => (e) => {
      const value = e.target.value;
      setFormData((prev) => ({ ...prev, [field]: value }));
      // Clear error when user starts typing
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: "" }));
      }
    },
    [errors]
  );

  // Handle Google Places input changes
  const handlePlacesChange = useCallback(
    (field) =>
      (value, additionalData = {}) => {
        setFormData((prev) => ({
          ...prev,
          [field]: value,
          ...additionalData,
        }));

        // Clear error when user selects an option
        if (errors[field]) {
          setErrors((prev) => ({ ...prev, [field]: "" }));
        }
      },
    [errors]
  );

  // Image Upload handlers
  const handleImageChange = useCallback(
    (field) => async (e) => {
      const subFolder = field === "restaurantImage" ? "restaurant" : "license";
      await cloudinaryUpload.handleFileChange(e, field, subFolder);
      
      // Update form data with file
      const file = e.target.files[0];
      if (file) {
        setFormData((prev) => ({ ...prev, [field]: file }));
      }
    },
    [cloudinaryUpload]
  );

  const removeImage = useCallback(
    (field) => {
      cloudinaryUpload.removeFile(field);
      setFormData((prev) => ({ ...prev, [field]: null }));
    },
    [cloudinaryUpload]
  );

  // Form Validation
  const validateForm = useCallback(() => {
    const newErrors = {};

    Object.keys(VENDOR_REGISTRATION_RULES).forEach((field) => {
      const rule = VENDOR_REGISTRATION_RULES[field];
      const value = formData[field];
      const error = validateField(value, rule);

      if (error) {
        newErrors[field] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  // Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const submissionData = {
        restaurantName: formData.storeName.trim(),
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        phone: formData.phone.trim(),
        image: cloudinaryUpload.urls.restaurantImage || formData.restaurantImage?.name || null,
        lat: formData.coordinates?.lat || null,
        lng: formData.coordinates?.lng || null,
        address: formData.storeAddress.trim(),
        foodLicense: cloudinaryUpload.urls.licenseImage || formData.licenseImage?.URL || null,
      };

      console.log("Vendor Registration Data:", submissionData);
      const response = await restaurantRegister(submissionData);
      console.log("Vendor Registration Response:", response);
      if (response.status === 200 || response.status === 201) {
        // Redirect to OTP verification with email
        enqueueSnackbar(response?.data?.message, {
          variant: "success",
        });
        navigate("/vendor-otp-verification", {
          state: { email: response?.data?.data?.email },
        });
      } else {
        enqueueSnackbar(response?.data?.message, {
          variant: "error",
        });
      }
    } catch (error) {
      console.error("Registration failed:", error);
    } finally {
      setLoading(false);
    }
  };

  // Render Functions
  const renderImageUpload = (field, label, folder) => {
    const isRestaurant = field === "restaurantImage";
    const fileInfo = cloudinaryUpload.getFileInfo(field);
    const preview = fileInfo.preview || fileInfo.url;
    const error = fileInfo.error || errors[field];
    const uploading = fileInfo.uploading;

    return (
      <Grid item size={{ xs: 12, sm: 6 }}>
        <Box>
          <Typography
            variant="body2"
            sx={{ mb: 1, fontWeight: 500, color: "#1F3C88" }}
          >
            {label} *
            {uploading && (
              <Typography
                component="span"
                variant="caption"
                sx={{
                  ml: 1,
                  color: "warning.main",
                }}
              >
                (Uploading...)
              </Typography>
            )}
            {fileInfo.hasUrl && !uploading && (
              <Typography
                component="span"
                variant="caption"
                sx={{
                  ml: 1,
                  color: "success.main",
                }}
              >
                (Uploaded)
              </Typography>
            )}
          </Typography>

          {!preview ? (
            <Button
              component="label"
              variant="outlined"
              startIcon={<Upload size={20} />}
              disabled={loading || uploading}
              sx={{
                width: "100%",
                height: "120px",
                borderStyle: "dashed",
                borderColor: error ? "error.main" : "#1F3C88",
                color: error ? "error.main" : "#1F3C88",
                backgroundColor: error
                  ? "rgba(211, 47, 47, 0.04)"
                  : "rgba(31, 60, 136, 0.04)",
                "&:hover": {
                  backgroundColor: error
                    ? "rgba(211, 47, 47, 0.08)"
                    : "rgba(31, 60, 136, 0.08)",
                  borderColor: error ? "error.dark" : "#1F3C88",
                },
              }}
            >
              <Box sx={{ textAlign: "center" }}>
                <Typography variant="body2">
                  Click to upload {isRestaurant ? "restaurant" : "license"}{" "}
                  image
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  JPEG, PNG, WebP (Max 5MB)
                </Typography>
              </Box>
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleImageChange(field)}
              />
            </Button>
          ) : (
            <Box sx={{ position: "relative" }}>
              <Box
                sx={{
                  width: "100%",
                  height: "120px",
                  borderRadius: 2,
                  overflow: "hidden",
                  border: "2px solid #1F3C88",
                }}
              >
                <img
                  src={preview}
                  alt={`${isRestaurant ? "Restaurant" : "License"} preview`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </Box>
              <Button
                size="small"
                onClick={() => removeImage(field)}
                disabled={loading || uploading}
                sx={{
                  position: "absolute",
                  top: 5,
                  right: 5,
                  minWidth: "auto",
                  width: 30,
                  height: 30,
                  backgroundColor: "rgba(0,0,0,0.7)",
                  color: "white",
                  "&:hover": { backgroundColor: "rgba(0,0,0,0.9)" },
                }}
              >
                <X size={16} />
              </Button>
            </Box>
          )}

          {error && (
            <Typography
              variant="caption"
              sx={{ color: "error.main", mt: 0.5, display: "block" }}
            >
              {error}
            </Typography>
          )}
        </Box>
      </Grid>
    );
  };

  const renderSubmitButton = () => (
    <Grid item size={{ xs: 12 }}>
      <CustomButton
        btnLabel={
          loading
            ? "Submitting..."
            : cloudinaryUpload.uploading.restaurantImage ||
              cloudinaryUpload.uploading.licenseImage
            ? "Uploading Images..."
            : "Register"
        }
        handlePressBtn={handleSubmit}
        variant="authbutton"
        disabled={
          loading ||
          cloudinaryUpload.uploading.restaurantImage ||
          cloudinaryUpload.uploading.licenseImage
        }
        width="100%"
        height="50px"
        borderRadius={3}
        btnTextColor="#fff"
      />
    </Grid>
  );

  const renderLoginLink = () => (
    <Box sx={{ mt: 3, textAlign: "center" }}>
      <Typography variant="body2">
        Already have an account?{" "}
        <Link
          onClick={() => navigate("/login")}
          sx={{
            cursor: "pointer",
            color: "#1F3C88",
            fontWeight: "bold",
          }}
        >
          Login here
        </Link>
      </Typography>
    </Box>
  );

  const renderForm = () => (
    <Box component="form" onSubmit={handleSubmit}>
      <Grid container spacing={2}>
        {renderPersonalInfoFields()}
        {renderContactFields()}
        {renderBusinessFields()}
        {renderImageUpload("restaurantImage", "Restaurant Image", "restaurant")}
        {renderImageUpload("licenseImage", "Business License", "license")}
        {renderSubmitButton()}
      </Grid>
    </Box>
  );

  const renderImageSection = () => (
    <Grid
      item
      size={{ xs: 12, sm: 12, md: 5 }}
      sx={{
        display: "block",
        minHeight: { xs: 200, md: "auto" },
      }}
    >
      <Box
        sx={{
          width: "100%",
          height: "100%",
          minHeight: { xs: 220, md: "100%" },
          "& img": {
            width: "100%",
            height: { xs: 220, md: "100%" },
            objectFit: "cover",
            display: "block",
          },
        }}
      >
        <img src={registerImage} alt="register" />
      </Box>
    </Grid>
  );

  const renderHeader = () => (
    <>
      <Box sx={{ textAlign: "center", mb: 1 }}>
        <img src={logo} alt="logo" width={150} height="auto" />
      </Box>
      <Typography variant="h5" textAlign="center">
        Vendor Registration
      </Typography>
      <Typography variant="subtitle2" textAlign="center">
        Join our platform and start selling your food
      </Typography>
    </>
  );

  const renderPersonalInfoFields = () => (
    <>
      <Grid item size={{ xs: 12, sm: 6 }}>
        <TextInput
          value={formData.firstName}
          onChange={handleChange("firstName")}
          placeholder="First Name"
          error={!!errors.firstName}
          helperText={errors.firstName}
          InputStartIcon={<User size={20} style={{ color: "#1F3C88" }} />}
        />
      </Grid>
      <Grid item size={{ xs: 12, sm: 6 }}>
        <TextInput
          value={formData.lastName}
          onChange={handleChange("lastName")}
          placeholder="Last Name"
          error={!!errors.lastName}
          helperText={errors.lastName}
          InputStartIcon={<User size={20} style={{ color: "#1F3C88" }} />}
        />
      </Grid>
    </>
  );

  const renderContactFields = () => (
    <>
      <Grid item size={{ xs: 12, sm: 6 }}>
        <TextInput
          type="email"
          value={formData.email}
          onChange={handleChange("email")}
          placeholder="Email Address"
          error={!!errors.email}
          helperText={errors.email}
          InputStartIcon={<Mail size={20} style={{ color: "#1F3C88" }} />}
        />
      </Grid>
      <Grid item size={{ xs: 12, sm: 6 }}>
        <TextInput
          type="tel"
          value={formData.phone}
          onChange={handleChange("phone")}
          placeholder="Phone Number"
          error={!!errors.phone}
          helperText={errors.phone}
          InputStartIcon={<Phone size={20} style={{ color: "#1F3C88" }} />}
        />
      </Grid>
    </>
  );

  const renderBusinessFields = () => (
    <>
      <Grid item size={{ xs: 12, sm: 6 }}>
        <TextInput
          type="password"
          value={formData.password}
          onChange={handleChange("password")}
          placeholder="Password"
          error={!!errors.password}
          helperText={errors.password}
          showPassIcon={true}
        />
      </Grid>
      <Grid item size={{ xs: 12, sm: 6 }}>
        <TextInput
          value={formData.storeName}
          onChange={handleChange("storeName")}
          placeholder="Store Name"
          error={!!errors.storeName}
          helperText={errors.storeName}
          InputStartIcon={<Store size={20} style={{ color: "#1F3C88" }} />}
        />
      </Grid>
      <Grid item size={{ xs: 12 }}>
        <GooglePlacesInput
          value={formData.storeAddress}
          onChange={handlePlacesChange("storeAddress")}
          placeholder="Enter store address"
          label="Store Address"
          error={!!errors.storeAddress}
          helperText={errors.storeAddress}
          type="address"
          required
        />
      </Grid>
      <Grid item size={{ xs: 12, sm: 6 }}>
        <GooglePlacesInput
          value={formData.city}
          onChange={handlePlacesChange("city")}
          placeholder="Enter city name"
          label="City"
          error={!!errors.city}
          helperText={errors.city}
          type="city"
          required
        />
      </Grid>
      <Grid item size={{ xs: 12, sm: 6 }}>
        <GooglePlacesInput
          value={formData.state}
          onChange={handlePlacesChange("state")}
          placeholder="Enter state/province"
          label="State/Province"
          error={!!errors.state}
          helperText={errors.state}
          type="state"
          required
        />
      </Grid>
    </>
  );

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 0,
        width: "100%",
        overflow: "auto",
        height: "100vh",
      }}
    >
      <Grid container>
        {/* Form Section */}
        <Grid
          item
          size={{ xs: 12, sm: 12, md: 7 }}
          sx={{
            p: { xs: 3, sm: 4, md: 6 },
            display: "flex",
            flexDirection: "column",
          }}
        >
          {renderHeader()}
          {renderForm()}
          {renderLoginLink()}
        </Grid>

        {/* Image Section */}
        {renderImageSection()}
      </Grid>
    </Paper>
  );
};

export default RegisterVendor;
