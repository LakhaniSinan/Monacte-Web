import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  Container,
  Link,
  TextField,
} from "@mui/material";
import { Mail, ArrowLeft, CheckCircle } from "lucide-react";
import CustomButton from "../../components/customButton";
import restaurantImage from "../../assets/restaurant-otp.jpeg";
import { AUTH_STYLES } from "./styles";
import {
  restaurantVerifyOtp,
  restaurantResendOtp,
} from "../../api/Modules/vendorFn";
import { enqueueSnackbar } from "notistack";

const VendorOTPVerification = () => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const navigate = useNavigate();
  const location = useLocation();
  const inputRefs = useRef([]);

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    } else {
      navigate("/register-vendor");
    }
  }, [location, navigate]);

  useEffect(() => {
    return () => {
      // Clear any existing timers
      setCountdown(3);
    };
  }, []);

  const handleOTPChange = (e, idx) => {
    const value = e.target.value.replace(/\D/, "");
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[idx] = value;
    setOtp(newOtp);
    
    // Move to next input if value entered
    if (value && idx < 5) {
      setTimeout(() => {
        inputRefs.current[idx + 1]?.focus();
      }, 10);
    }
    // Move to previous input if deleted
    if (!value && idx > 0) {
      setTimeout(() => {
        inputRefs.current[idx - 1]?.focus();
      }, 10);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const otpString = otp.join("");
    if (otpString.length !== 6) {
      enqueueSnackbar("Please enter a valid 6-digit OTP", {
        variant: "error",
      });
      return;
    }

    setIsLoading(true);

    try {
      // API call for vendor OTP verification
      const payload = {
        email: email,
        otp: otpString,
      };

      const response = await restaurantVerifyOtp(payload);
      console.log("Vendor OTP verification response:", response);

      if (response.status === 200 || response.status === 201) {
        setIsVerified(true);
        enqueueSnackbar(response?.data?.message, {
          variant: "success",
        });
        // Start countdown for redirect
        const timer = setInterval(() => {
          setCountdown((prev) => {
            if (prev <= 1) {
              clearInterval(timer);
              navigate("/vendor-dashboard");
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else {
        enqueueSnackbar(response?.data?.message, {
          variant: "error",
        });
      }
    } catch (error) {
      console.error("OTP verification error:", error);
      enqueueSnackbar(
        error?.response?.data?.message || "Invalid OTP. Please try again.",
        {
          variant: "error",
        }
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      setIsResending(true);

      const payload = {
        email: email,
      };

      const response = await restaurantResendOtp(payload);
      console.log("Resend OTP response:", response);
      if (response.status === 200 || response.status === 201) {
        setOtp(["", "", "", "", "", ""]);
        inputRefs.current[0]?.focus();
        enqueueSnackbar("OTP resent successfully", {
          variant: "success",
        });
      } else {
        enqueueSnackbar("Failed to resend OTP. Please try again.", {
          variant: "error",
        });
      }
    } catch (error) {
      console.error("Resend OTP error:", error);
      enqueueSnackbar("Failed to resend OTP. Please try again.", {
        variant: "error",
      });
    } finally {
      setIsResending(false);
    }
  };

  if (isVerified) {
    return (
      <Container maxWidth="lg" sx={AUTH_STYLES.container}>
        <Box
          sx={{
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Paper elevation={3} sx={AUTH_STYLES.paper}>
            <Box sx={{ ...AUTH_STYLES.leftSection, textAlign: "center" }}>
              <CheckCircle size={64} color="#4CAF50" sx={{ mb: 2 }} />
              <Typography
                variant="h4"
                sx={{ ...AUTH_STYLES.title, color: "#4CAF50", mb: 2 }}
              >
                🎉 Vendor Verified Successfully!
              </Typography>
              <Typography variant="subtitle1" sx={AUTH_STYLES.subtitle}>
                Your vendor account has been verified and activated. You can now
                access your dashboard and start managing your restaurant.
              </Typography>
              <Typography
                variant="body2"
                sx={{ mt: 2, color: "#666", fontWeight: 500 }}
              >
                Redirecting to dashboard in {countdown} seconds...
              </Typography>
            </Box>
            <Box sx={AUTH_STYLES.rightSection}>
              <img
                src={restaurantImage}
                alt="vendor verified"
                style={{ width: "100%" }}
              />
            </Box>
          </Paper>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={AUTH_STYLES.container}>
      <Box
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Paper elevation={3} sx={AUTH_STYLES.paper}>
          {/* Left Section - Form */}
          <Box sx={AUTH_STYLES.leftSection}>
            {/* Back Link */}
            <Link
              onClick={() => navigate("/register-vendor")}
              sx={AUTH_STYLES.backLink}
            >
              <ArrowLeft size={16} />
              Back to Vendor Registration
            </Link>

            {/* Title */}
            <Typography variant="h3" sx={AUTH_STYLES.title}>
              Verify Vendor Account
            </Typography>
            <Typography variant="subtitle2" sx={AUTH_STYLES.subtitle}>
              We've sent a verification code to your email address. Please enter
              the 6-digit code below to verify your vendor account.
              <br />
            </Typography>

            {/* Email Display */}
            <Box sx={AUTH_STYLES.emailDisplay}>
              <Mail size={16} />
              <Typography
                variant="body2"
                sx={{ color: "primary.maintwo", fontWeight: 500 }}
              >
                {email}
              </Typography>
            </Box>

            {/* Form */}
            <Box component="form" onSubmit={handleSubmit} sx={AUTH_STYLES.form}>
                             {/* OTP Input Fields */}
               <Box sx={AUTH_STYLES.otpContainer}>
                 {otp.map((digit, index) => (
                   <TextField
                     key={index}
                     ref={(el) => (inputRefs.current[index] = el)}
                     value={digit}
                     onChange={(e) => handleOTPChange(e, index)}
                     onKeyDown={(e) => {
                       if (e.key === 'Backspace' && !digit && index > 0) {
                         inputRefs.current[index - 1]?.focus();
                       }
                     }}
                     sx={AUTH_STYLES.otpInput}
                     inputProps={{
                       maxLength: 1,
                       style: { textAlign: "center" },
                       inputMode: "numeric",
                       pattern: "[0-9]*"
                     }}
                     placeholder="-"
                     disabled={isLoading}
                   />
                 ))}
               </Box>

              {/* Submit Button */}
              <CustomButton
                btnLabel={
                  isLoading ? "🔍 Verifying..." : "✅ Verify Vendor Account"
                }
                handlePressBtn={handleSubmit}
                variant="authbutton"
                width="100%"
                height="50px"
                borderRadius={3}
                btnTextColor="#fff"
                sx={{ mb: 2, mt: 2 }}
                disabled={isLoading || isResending}
              />

              {/* Resend OTP Link */}
              <Typography variant="body2" sx={{ textAlign: "center" }}>
                Didn't receive the code?{" "}
                <Link
                  onClick={handleResendOTP}
                  sx={AUTH_STYLES.resendLink}
                  disabled={isLoading || isResending}
                >
                  {isResending ? "🔄 Resending..." : "📧 Resend OTP"}
                </Link>
              </Typography>
            </Box>
          </Box>

          {/* Right Section - Illustration */}
          <Box sx={AUTH_STYLES.rightSection}>
            <img
              src={restaurantImage}
              alt="vendor verification"
              style={{ width: "100%" }}
            />
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default VendorOTPVerification;
