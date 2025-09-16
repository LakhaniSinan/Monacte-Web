// Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  Container,
  Link,
  CircularProgress,
} from "@mui/material";
import { Lock, Mail } from "lucide-react";
import TextInput from "../../components/textInput";
import CustomButton from "../../components/customButton";
import loanImage from "../../assets/loan-vector.jpg";
import { AUTH_STYLES } from "./styles";
import logo from "../../assets/logo-app.png";
import useUserStore from "../../zustand/useUserStore";
import { restaurantLogin } from "../../api/Modules/vendorFn";
import { adminLogin } from "../../api/Modules/admin/adminFn";
import { enqueueSnackbar } from "notistack";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setUserData = useUserStore((state) => state.setUserData);

  const handleChange = (field) => (e) => {
    const value = field === "rememberMe" ? e.target.checked : e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Check if email contains "admin" to determine which API to call
      const isAdminEmail = formData.email.toLowerCase().includes("admin");
      
      const response = isAdminEmail 
        ? await adminLogin({
            email: formData.email,
            password: formData.password,
          })
        : await restaurantLogin({
            email: formData.email,
            password: formData.password,
          });

      if (response?.status === 200 || response?.status === 201) {
        // Save user data and token based on login type
        const userData = isAdminEmail 
          ? {
              ...response.data.data.admin,
              role: "admin",
            }
          : {
              ...response.data.data.restaurant,
              role: "vendor",
            };

        localStorage.setItem("token", response.data.data.token);
        enqueueSnackbar(response?.data?.message, {
          variant: "success",
        });
        setUserData(userData);
        console.log("Login Success:", userData);
        navigate("/");
      } else {
        enqueueSnackbar(response?.data?.message, {
          variant: "error",
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      enqueueSnackbar(error?.response?.data?.message, {
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={AUTH_STYLES.container}>
      <Paper elevation={3} sx={AUTH_STYLES.paper}>
        {/* Right Section */}
        <Box sx={AUTH_STYLES.rightSection}>
          <img
            src={loanImage}
            alt="login"
            style={{ width: "100%", height: "100%" }}
          />
        </Box>

        {/* Left Section */}
        <Box sx={AUTH_STYLES.leftSection}>
          {/* Logo */}
          <Box sx={AUTH_STYLES.logoContainer}>
            <img src={logo} alt="logo" width={300} height={"100%"} />
          </Box>

          {/* Welcome */}
          <Typography variant="h2" sx={AUTH_STYLES.welcomeText}>
            Hello,
          </Typography>
          <Typography variant="h2" sx={AUTH_STYLES.welcomeText}>
            Welcome Back
          </Typography>
          <Typography variant="subtitle2" sx={AUTH_STYLES.subtitle}>
            Hey, welcome back to your special place
          </Typography>

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit} sx={AUTH_STYLES.form80}>
            <TextInput
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange("email")}
              placeholder="stanley@gmail.com"
              InputStartIcon={<Mail size={20} style={{ color: "#1F3C88" }} />}
              sx={{ mb: 1 }}
            />

            <TextInput
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange("password")}
              placeholder="Enter your password"
              showPassIcon={true}
              InputStartIcon={<Lock size={20} style={{ color: "#1F3C88" }} />}
              sx={{ mb: 1 }}
            />

            {error && (
              <Typography color="error" sx={{ mb: 2 }}>
                {error}
              </Typography>
            )}

            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "center", md: "flex-end" },
                alignItems: "center",
                mb: 3,
              }}
            >
              <Link
                onClick={() => navigate("/forgot-password")}
                sx={AUTH_STYLES.forgotPassword}
                style={{ cursor: "pointer" }}
              >
                Forgot Password?
              </Link>
            </Box>

            <CustomButton
              btnLabel={loading ? "Signing In..." : "Sign In"}
              handlePressBtn={handleSubmit}
              variant="authbutton"
              width="100%"
              height="50px"
              borderRadius={3}
              btnTextColor="#fff"
              disabled={loading}
              startIcon={
                loading ? <CircularProgress size={20} color="inherit" /> : null
              }
            />
            <Box>
              <Typography
                variant="subtitle2"
                sx={{
                  ...AUTH_STYLES.subtitle,
                  fontSize: "12px",
                  textAlign: "center",
                  mt: 1,
                }}
              >
                Don't have an account?{" "}
                <span
                  style={{ color: "#BE1E2D", cursor: "pointer" }}
                  onClick={() => navigate("/register-vendor")}
                >
                  Register as vendor
                </span>
              </Typography>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default Login;
