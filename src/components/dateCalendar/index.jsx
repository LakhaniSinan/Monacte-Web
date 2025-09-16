import React, { useState } from "react";
import {
  Box,
  TextField,
  Popover,
  IconButton,
  Typography,
  Paper,
} from "@mui/material";
import { Calendar, X } from "lucide-react";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format } from "date-fns";

const CustomDateCalendar = ({
  value,
  onChange,
  label = "Select Date",
  placeholder = "Choose a date",
  error = false,
  helperText = "",
  disabled = false,
  minDate = null,
  maxDate = null,
  width = "100%",
  ...props
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedDate, setSelectedDate] = useState(value ? new Date(value) : null);

  const handleClick = (event) => {
    if (!disabled) {
      setAnchorEl(event.currentTarget);
    }
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDateSelect = (newDate) => {
    setSelectedDate(newDate);
    onChange?.(newDate);
    handleClose();
  };

  const handleClear = () => {
    setSelectedDate(null);
    onChange?.(null);
  };

  const open = Boolean(anchorEl);

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ width: width }}>
        <Typography
          variant="body2"
          color="#000"
          fontWeight={500}
          mb={1.5}
          sx={{ fontSize: "14px" }}
        >
          {label}
        </Typography>
        
        <Box
          sx={{
            position: "relative",
            display: "flex",
            alignItems: "center",
          }}
        >
          <TextField
            fullWidth
            value={selectedDate ? format(selectedDate, "yyyy-MM-dd") : ""}
            placeholder={placeholder}
            onClick={handleClick}
            error={error}
            helperText={helperText}
            disabled={disabled}
            InputProps={{
              readOnly: true,
              startAdornment: (
                <Calendar
                  size={18}
                  color="#666"
                  style={{ marginRight: "8px" }}
                />
              ),
              endAdornment: selectedDate && !disabled && (
                <IconButton
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClear();
                  }}
                  sx={{ mr: 1 }}
                >
                  <X size={16} color="#666" />
                </IconButton>
              ),
              sx: {
                backgroundColor: "#F9FAFB",
                borderRadius: "8px",
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: error ? "#d32f2f" : "#E5E7EB",
                  },
                  "&:hover fieldset": {
                    borderColor: error ? "#d32f2f" : "#D1D5DB",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: error ? "#d32f2f" : "#d00303",
                  },
                },
                "& .MuiInputBase-input": {
                  padding: "12px 14px",
                  fontSize: "14px",
                  color: "#374151",
                  cursor: disabled ? "not-allowed" : "pointer",
                },
                "& .MuiInputBase-input::placeholder": {
                  color: "#9CA3AF",
                  opacity: 1,
                },
              },
            }}
            {...props}
          />
        </Box>

        <Popover
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "left",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "left",
          }}
          PaperProps={{
            sx: {
              mt: 1,
              borderRadius: "12px",
              boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
              border: "1px solid #E5E7EB",
            },
          }}
        >
          <Paper
            sx={{
              p: 2,
              borderRadius: "12px",
              "& .MuiDateCalendar-root": {
                "& .MuiPickersCalendarHeader-root": {
                  paddingLeft: 2,
                  paddingRight: 2,
                  paddingTop: 1,
                },
                "& .MuiPickersCalendarHeader-label": {
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#111827",
                },
                "& .MuiPickersArrowSwitcher-root": {
                  "& .MuiIconButton-root": {
                    color: "#6B7280",
                    "&:hover": {
                      backgroundColor: "#F3F4F6",
                    },
                  },
                },
                "& .MuiDayCalendar-weekContainer": {
                  "& .MuiPickersDay-root": {
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#374151",
                    "&:hover": {
                      backgroundColor: "#F3F4F6",
                    },
                    "&.Mui-selected": {
                      backgroundColor: "#d00303",
                      color: "white",
                      "&:hover": {
                        backgroundColor: "#b80202",
                      },
                    },
                    "&.MuiPickersDay-today": {
                      border: "1px solid #d00303",
                      color: "#d00303",
                      fontWeight: 600,
                    },
                  },
                },
                "& .MuiPickersCalendarHeader-switchViewButton": {
                  color: "#6B7280",
                },
              },
            }}
          >
            <DateCalendar
              value={selectedDate}
              onChange={handleDateSelect}
              minDate={minDate}
              maxDate={maxDate}
              disablePast={false}
              views={["year", "month", "day"]}
            />
          </Paper>
        </Popover>
      </Box>
    </LocalizationProvider>
  );
};

export default CustomDateCalendar;
