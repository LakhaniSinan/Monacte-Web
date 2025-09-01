// Vendor Registration (responsive Grid - form: md=7, image: md=5)
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  Container,
  Link,
  Grid,
  Button,
  Avatar,
} from "@mui/material";
import { Store, Mail, Phone, MapPin, User, Upload, X } from "lucide-react";
import TextInput from "../../components/textInput";
import CustomButton from "../../components/customButton";
import { AUTH_STYLES } from "./styles";
import logo from "../../assets/logo-app.png";
import registerImage from "../../assets/restuatrents-bg-6.jpg";

const RegisterVendor = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    storeName: "",
    storeAddress: "",
    city: "",
    restaurantImage: null,
    licenseImage: null,
  });

  const [imagePreviews, setImagePreviews] = useState({
    restaurantImage: null,
    licenseImage: null,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleImageChange = (field) => (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
      if (!validTypes.includes(file.type)) {
        setErrors((prev) => ({
          ...prev,
          [field]: "Please select a valid image file (JPEG, PNG, WebP)",
        }));
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          [field]: "File size should be less than 5MB",
        }));
        return;
      }

      // Update form data
      setFormData((prev) => ({ ...prev, [field]: file }));

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreviews((prev) => ({ ...prev, [field]: e.target.result }));
      };
      reader.readAsDataURL(file);

      // Clear any existing error
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: "" }));
      }
    }
  };

  const removeImage = (field) => {
    setFormData((prev) => ({ ...prev, [field]: null }));
    setImagePreviews((prev) => ({ ...prev, [field]: null }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName) newErrors.firstName = "First name is required";
    if (!formData.lastName) newErrors.lastName = "Last name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.phone) newErrors.phone = "Phone number is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (!formData.storeName) newErrors.storeName = "Store name is required";
    if (!formData.storeAddress)
      newErrors.storeAddress = "Store address is required";
    if (!formData.city) newErrors.city = "City is required";
    if (!formData.restaurantImage)
      newErrors.restaurantImage = "Restaurant image is required";
    if (!formData.licenseImage)
      newErrors.licenseImage = "License image is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      // Create FormData for file uploads
      const submitData = new FormData();

      // Add all text fields
      Object.keys(formData).forEach((key) => {
        if (key !== "restaurantImage" && key !== "licenseImage") {
          submitData.append(key, formData[key]);
        }
      });

      // Add image files
      if (formData.restaurantImage) {
        submitData.append("restaurantImage", formData.restaurantImage);
      }
      if (formData.licenseImage) {
        submitData.append("licenseImage", formData.licenseImage);
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("Vendor Registration Data:", {
        ...formData,
        restaurantImage: formData.restaurantImage?.name || null,
        licenseImage: formData.licenseImage?.name || null,
      });

      // Show success message and redirect
      alert(
        "Registration submitted successfully! Your application is under review."
      );
      navigate("/login");
    } catch (error) {
      console.error("Registration failed:", error);
      alert("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    // <Container maxWidth="xl" sx={AUTH_STYLES.container}>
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
        {/* FORM: xs=12 sm=12 md=7 */}
        <Grid
          item
          size={{ xs: 12, sm: 12, md: 7 }}
          sx={{
            p: { xs: 3, sm: 4, md: 6 },
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Logo */}
          <Box sx={{ textAlign: "center", mb: 1 }}>
            <img src={logo} alt="logo" width={150} height="auto" />
          </Box>

          {/* Welcome */}
          <Typography
            variant="h5"
            sx={{
              textAlign: "center",
              color: "primary.maintwo",
              fontWeight: "bold",
            }}
          >
            Vendor Registration
          </Typography>
          <Typography
            variant="subtitle2"
            sx={{
              textAlign: "center",
              mb: 1,
              color: "#666",
              fontSize: "12px",
            }}
          >
            Join our platform and start selling your food
          </Typography>

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              {/* First + Last Name */}
              <Grid item size={{ xs: 12, sm: 6 }}>
                <TextInput
                  value={formData.firstName}
                  onChange={handleChange("firstName")}
                  placeholder="First Name"
                  error={!!errors.firstName}
                  helperText={errors.firstName}
                  InputStartIcon={
                    <User size={20} style={{ color: "#1F3C88" }} />
                  }
                />
              </Grid>

              <Grid item size={{ xs: 12, sm: 6 }}>
                <TextInput
                  value={formData.lastName}
                  onChange={handleChange("lastName")}
                  placeholder="Last Name"
                  error={!!errors.lastName}
                  helperText={errors.lastName}
                  InputStartIcon={
                    <User size={20} style={{ color: "#1F3C88" }} />
                  }
                />
              </Grid>

              {/* Email + Phone */}
              <Grid item size={{ xs: 12, sm: 6 }}>
                <TextInput
                  type="email"
                  value={formData.email}
                  onChange={handleChange("email")}
                  placeholder="Email Address"
                  error={!!errors.email}
                  helperText={errors.email}
                  InputStartIcon={
                    <Mail size={20} style={{ color: "#1F3C88" }} />
                  }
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
                  InputStartIcon={
                    <Phone size={20} style={{ color: "#1F3C88" }} />
                  }
                />
              </Grid>

              {/* Password + Store Name */}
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
                  InputStartIcon={
                    <Store size={20} style={{ color: "#1F3C88" }} />
                  }
                />
              </Grid>

              {/* Store Address */}
              <Grid item size={{ xs: 12 }}>
                <TextInput
                  value={formData.storeAddress}
                  onChange={handleChange("storeAddress")}
                  placeholder="Store Address"
                  error={!!errors.storeAddress}
                  helperText={errors.storeAddress}
                  InputStartIcon={
                    <MapPin size={20} style={{ color: "#1F3C88" }} />
                  }
                />
              </Grid>

              {/* City */}
              <Grid item size={{ xs: 12 }}>
                <TextInput
                  value={formData.city}
                  onChange={handleChange("city")}
                  placeholder="City"
                  error={!!errors.city}
                  helperText={errors.city}
                />
              </Grid>

              {/* Restaurant Image Upload */}
              <Grid item size={{ xs: 12, sm: 6 }}>
                <Box>
                  <Typography
                    variant="body2"
                    sx={{
                      mb: 1,
                      fontWeight: 500,
                      color: "#1F3C88",
                    }}
                  >
                    Restaurant Image *
                  </Typography>

                  {!imagePreviews.restaurantImage ? (
                    <Button
                      component="label"
                      variant="outlined"
                      startIcon={<Upload size={20} />}
                      sx={{
                        width: "100%",
                        height: "120px",
                        borderStyle: "dashed",
                        borderColor: errors.restaurantImage
                          ? "error.main"
                          : "#1F3C88",
                        color: errors.restaurantImage
                          ? "error.main"
                          : "#1F3C88",
                        backgroundColor: errors.restaurantImage
                          ? "rgba(211, 47, 47, 0.04)"
                          : "rgba(31, 60, 136, 0.04)",
                        "&:hover": {
                          backgroundColor: errors.restaurantImage
                            ? "rgba(211, 47, 47, 0.08)"
                            : "rgba(31, 60, 136, 0.08)",
                          borderColor: errors.restaurantImage
                            ? "error.dark"
                            : "#1F3C88",
                        },
                      }}
                    >
                      <Box sx={{ textAlign: "center" }}>
                        <Typography variant="body2">
                          Click to upload restaurant image
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ color: "text.secondary" }}
                        >
                          JPEG, PNG, WebP (Max 5MB)
                        </Typography>
                      </Box>
                      <input
                        type="file"
                        hidden
                        accept="image/*"
                        onChange={handleImageChange("restaurantImage")}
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
                          src={imagePreviews.restaurantImage}
                          alt="Restaurant preview"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      </Box>
                      <Button
                        size="small"
                        onClick={() => removeImage("restaurantImage")}
                        sx={{
                          position: "absolute",
                          top: 5,
                          right: 5,
                          minWidth: "auto",
                          width: 30,
                          height: 30,
                          backgroundColor: "rgba(0,0,0,0.7)",
                          color: "white",
                          "&:hover": {
                            backgroundColor: "rgba(0,0,0,0.9)",
                          },
                        }}
                      >
                        <X size={16} />
                      </Button>
                    </Box>
                  )}

                  {errors.restaurantImage && (
                    <Typography
                      variant="caption"
                      sx={{
                        color: "error.main",
                        mt: 0.5,
                        display: "block",
                      }}
                    >
                      {errors.restaurantImage}
                    </Typography>
                  )}
                </Box>
              </Grid>

              {/* License Image Upload */}
              <Grid item size={{ xs: 12, sm: 6 }}>
                <Box>
                  <Typography
                    variant="body2"
                    sx={{
                      mb: 1,
                      fontWeight: 500,
                      color: "#1F3C88",
                    }}
                  >
                    Business License *
                  </Typography>

                  {!imagePreviews.licenseImage ? (
                    <Button
                      component="label"
                      variant="outlined"
                      startIcon={<Upload size={20} />}
                      sx={{
                        width: "100%",
                        height: "120px",
                        borderStyle: "dashed",
                        borderColor: errors.licenseImage
                          ? "error.main"
                          : "#1F3C88",
                        color: errors.licenseImage ? "error.main" : "#1F3C88",
                        backgroundColor: errors.licenseImage
                          ? "rgba(211, 47, 47, 0.04)"
                          : "rgba(31, 60, 136, 0.04)",
                        "&:hover": {
                          backgroundColor: errors.licenseImage
                            ? "rgba(211, 47, 47, 0.08)"
                            : "rgba(31, 60, 136, 0.08)",
                          borderColor: errors.licenseImage
                            ? "error.dark"
                            : "#1F3C88",
                        },
                      }}
                    >
                      <Box sx={{ textAlign: "center" }}>
                        <Typography variant="body2">
                          Click to upload license image
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ color: "text.secondary" }}
                        >
                          JPEG, PNG, WebP (Max 5MB)
                        </Typography>
                      </Box>
                      <input
                        type="file"
                        hidden
                        accept="image/*"
                        onChange={handleImageChange("licenseImage")}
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
                          src={imagePreviews.licenseImage}
                          alt="License preview"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      </Box>
                      <Button
                        size="small"
                        onClick={() => removeImage("licenseImage")}
                        sx={{
                          position: "absolute",
                          top: 5,
                          right: 5,
                          minWidth: "auto",
                          width: 30,
                          height: 30,
                          backgroundColor: "rgba(0,0,0,0.7)",
                          color: "white",
                          "&:hover": {
                            backgroundColor: "rgba(0,0,0,0.9)",
                          },
                        }}
                      >
                        <X size={16} />
                      </Button>
                    </Box>
                  )}

                  {errors.licenseImage && (
                    <Typography
                      variant="caption"
                      sx={{
                        color: "error.main",
                        mt: 0.5,
                        display: "block",
                      }}
                    >
                      {errors.licenseImage}
                    </Typography>
                  )}
                </Box>
              </Grid>

              {/* Submit Button */}
              <Grid item size={{ xs: 12 }}>
                <CustomButton
                  btnLabel={loading ? "Submitting..." : "Register"}
                  handlePressBtn={handleSubmit}
                  variant="authbutton"
                  disabled={loading}
                  width="100%"
                  height="50px"
                  borderRadius={3}
                  btnTextColor="#fff"
                />
              </Grid>
            </Grid>
          </Box>

          {/* Login Link */}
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
        </Grid>

        {/* IMAGE: xs=12 sm=12 md=5 */}
        <Grid
          item
          size={{ xs: 12, sm: 12, md: 5 }}
          sx={{
            // Ensure image area takes full height of Paper on larger screens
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
      </Grid>
    </Paper>
    // </Container>
  );
};

export default RegisterVendor;
