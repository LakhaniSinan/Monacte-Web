// Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Paper, Typography, Container, Link } from "@mui/material";
import { Lock, Mail } from "lucide-react";
import TextInput from "../../components/textInput";
import CustomButton from "../../components/customButton";
import loanImage from "../../assets/loan-vector.jpg";
import { AUTH_STYLES } from "./styles";
import logo from "../../assets/logo-app.png";
import useUserStore from "../../zustand/useUserStore";

// Dummy Users
const dummyUsers = [
  {
    email: "admin@example.com",
    password: "admin123",
    role: "admin",
  },
  {
    email: "vendor@example.com",
    password: "123456",
    role: "vendor",
  },
];

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const setUserData = useUserStore((state) => state.setUserData);

  const handleChange = (field) => (e) => {
    const value = field === "rememberMe" ? e.target.checked : e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      return;
    }

    // Check dummy user
    const foundUser = dummyUsers.find(
      (u) => u.email === formData.email && u.password === formData.password
    );

    if (!foundUser) {
      setError("Invalid email or password");
      return;
    }

    // Save user in zustand store
    setUserData(foundUser);

    console.log("Login Success:", foundUser);

    // Navigate role based
    navigate("/");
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
              btnLabel="Sign In"
              handlePressBtn={handleSubmit}
              variant="authbutton"
              width="100%"
              height="50px"
              borderRadius={3}
              btnTextColor="#fff"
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
