import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#FDD125", // Brand Yellow
      maintwo: "#BE1E2D", // Brand Red
      text: "#151515",
      light: "#FFE066",
      dark: "#C7A000",
      contrastText: "#151515",
    },
    secondary: {
      main: "#BE1E2D",
      light: "#E74C3C",
      dark: "#8B0000",
      contrastText: "#ffffff",
    },
    background: {
      default: "#FFF6EE",
      paper: "#ffffff",
      dark: "#151515",
    },
    gradient: {
      primary: "linear-gradient(90deg,rgb(124, 6, 6), #BE1E2D)",
      secondary: "linear-gradient(135deg, #151515, #BE1E2D)",
      card: "linear-gradient(135deg, #FDD125, #BE1E2D)",
      auth: "linear-gradient(135deg, #151515, #FDD125)",
    },
    text: {
      primary: "#151515",
      secondary: "#67768B",
      disabled: "#9E9E9E",
      white: "#ffffff",
    },
    error: {
      main: "#d32f2f",
      light: "#ef5350",
      dark: "#c62828",
    },
    success: {
      main: "#2e7d32",
      light: "#4caf50",
      dark: "#1b5e20",
    },
  },
  typography: {
    fontFamily: '"Poppins", sans-serif',
    h1: {
      fontSize: 48,
      fontWeight: 700,
      color: "#151515",
      fontFamily: '"Poppins", sans-serif',
    },
    h2: {
      fontSize: 40,
      fontWeight: 700,
      color: "#151515",
      fontFamily: '"Poppins", sans-serif',
    },
    h3: {
      fontSize: 32,
      fontWeight: 700,
      color: "#151515",
      fontFamily: '"Poppins", sans-serif',
    },
    h4: {
      fontSize: 28,
      fontWeight: 600,
      color: "#151515",
      fontFamily: '"Poppins", sans-serif',
    },
    h5: {
      fontSize: 24,
      fontWeight: 600,
      color: "#151515",
      fontFamily: '"Poppins", sans-serif',
    },
    h6: {
      fontSize: 20,
      fontWeight: 600,
      color: "#151515",
      fontFamily: '"Poppins", sans-serif',
    },
    subtitle1: {
      fontSize: 16,
      fontWeight: 500,
      color: "#67768B",
      fontFamily: '"Poppins", sans-serif',
      lineHeight: 1.5,
    },
    subtitle2: {
      fontSize: 14,
      fontWeight: 400,
      color: "#67768B",
      fontFamily: '"Poppins", sans-serif',
      lineHeight: 1.5,
    },
    body1: {
      fontSize: 16,
      fontWeight: 400,
      color: "#151515",
      fontFamily: '"Poppins", sans-serif',
    },
    body2: {
      fontSize: 14,
      fontWeight: 400,
      color: "#67768B",
      fontFamily: '"Poppins", sans-serif',
    },
    caption: {
      fontSize: 12,
      fontWeight: 400,
      color: "#67768B",
      fontFamily: '"Poppins", sans-serif',
    },
    button: {
      fontSize: 16,
      fontWeight: 500,
      color: "#ffffff",
      fontFamily: '"Poppins", sans-serif',
      textTransform: "none",
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          transition: "all 0.3s ease",
        },
      },
      variants: [
        {
          props: { variant: "gradient" },
          style: {
            background: "linear-gradient(135deg, #FDD125, #BE1E2D)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            "&:hover": {
              transform: "translateY(-5px)",
              boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
            },
          },
        },
      ],
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 12,
          fontWeight: 400,
          fontFamily: '"Poppins", sans-serif',
        },
      },
      variants: [
        {
          props: { variant: "gradient" },
          style: {
            background: "linear-gradient(90deg, #FDD125, #BE1E2D)",
            color: "#ffffff",
            padding: "12px",
            fontSize: "16px",
            "&:hover": {
              background: "linear-gradient(90deg, #BE1E2D, #FDD125)",
              transform: "translateY(-2px)",
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
            },
          },
        },
        {
          props: { variant: "authbutton" },
          style: {
            background: "linear-gradient(90deg,rgb(114, 19, 4), #BE1E2D)",
            color: "#fff",
            padding: "30px 30px",
            fontSize: "18px",
            borderRadius: "8px",
            fontWeight: 700,
            "&:hover": {
              background: "linear-gradient(90deg, #BE1E2D,rgb(114, 19, 4))",
              transform: "translateY(-2px)",
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
            },
          },
        },
        {
          props: { variant: "socail" },
          style: {
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            borderRadius: "4px",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            padding: "5px 26px",
            color: "#ffffff",
            textTransform: "none",
            fontSize: "12px",
            fontWeight: "500",
            display: "flex",
            alignItems: "center",
            gap: "4px",
            "&:hover": {
              backgroundColor: "rgba(255, 255, 255, 0.2)",
            },
          },
        },
        {
          props: { variant: "webbutton" },
          style: {
            background: "#FDD125",
            color: "#151515",
            padding: "30px 30px",
            fontSize: "18px",
            borderRadius: "12px",
            fontWeight: 500,
            "&:hover": {
              background: "#FDD125",
              transform: "translateY(-2px)",
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
            },
          },
        },
        {
          props: { variant: "errorbtn" },
          style: {
            background: "linear-gradient(to top, #FDA1A1, #FF0000)",
            color: "#ffff",
            padding: "30px 30px",
            fontSize: "18px",
            borderRadius: "8px",
            fontWeight: 500,
            "&:hover": {
              background: "linear-gradient(to top, #FDA1A1, #FF0000)",
              transform: "translateY(-2px)",
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
            },
          },
        },
        {
          props: { variant: "customGrey" },
          style: {
            backgroundColor: "#F8FAFC",
            fontSize: 12,
            height: 34,
            width: 80,
            textTransform: "none",
            border: "1px solid",
            borderColor: "#E5E7EB",
            color: "#374151",
            "&:hover": {
              backgroundColor: "#f1f5f9",
            },
          },
        },
        {
          props: { variant: "customOutlined" },
          style: {
            backgroundColor: "#F8FAFC",
            fontSize: 12,
            height: 34,
            width: 150,
            textTransform: "none",
            border: "1px solid",
            borderColor: "#FDD125",
            color: "#FDD125",
          },
        },
      ],
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: 8,
          borderRadius: 4,
          backgroundColor: "rgba(255,255,255,0.1)",
        },
        bar: {
          borderRadius: 4,
          background: "linear-gradient(90deg, #FDD125, #BE1E2D)",
        },
      },
    },
    MuiBox: {
      variants: [
        {
          props: { variant: "authBox" },
          style: {
            backgroundColor: "#f4f4f4",
            padding: "16px",
            borderRadius: "8px",
            boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
          },
        },
      ],
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          fontFamily: '"Poppins", sans-serif',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
      variants: [
        {
          props: { variant: "softInput" },
          style: {
            backgroundColor: "#eaf3eb",
            borderRadius: "8px",
            "& .MuiOutlinedInput-root": {
              borderRadius: "15px",
              background: "#eaf3eb",
              "& fieldset": {
                borderColor: "transparent",
                borderRadius: "15px",
              },
              "&:hover fieldset": {
                borderColor: "#fff",
                borderRadius: "15px",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#ffff",
                borderRadius: "15px",
              },
            },
            "& .MuiInputBase-input": {
              padding: "10px 14px",
              borderRadius: "15px",
            },
          },
        },
        {
          props: { variant: "customInput" },
          style: {
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            borderRadius: "15px",
            "& .MuiOutlinedInput-root": {
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              "& fieldset": {
                borderColor: "transparent",
              },
              "&:hover fieldset": {
                borderColor: "#fff",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#fff",
              },
            },
            "& .MuiInputBase-input": {
              color: "white",
            },
          },
        },
      ],
      styleOverrides: {
        root: {
          fontFamily: '"Poppins", sans-serif',
        },
      },
    },
  },
});

export default theme;
