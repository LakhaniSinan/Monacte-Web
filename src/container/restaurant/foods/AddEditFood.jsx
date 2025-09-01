import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  MenuItem,
  Avatar,
  Chip,
} from "@mui/material";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, Upload, Star } from "lucide-react";
import TextInput from "../../../components/textInput";
import CustomSelect from "../../../components/customSelect";
import CustomSwitch from "../../../components/switch";
import CustomButton from "../../../components/customButton";
import { flavors } from "../flavors/index";

const AddEditFood = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { type } = useParams();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
    coverImage: "",
    price: "",
    discount: "",
    category: "",
    flavors: "",
    rating: 0,
    status: "Active",
  });

  const categories = [
    "Rice",
    "Fast Food",
    "Pizza",
    "Curry",
    "Dessert",
    "Beverages",
    "Appetizers",
    "Main Course",
  ];

  useEffect(() => {
    if (type === "edit" && location.state?.foodData) {
      const incoming = location.state.foodData;
      setFormData({
        ...incoming,
        flavors: Array.isArray(incoming?.flavors)
          ? incoming.flavors[0] || ""
          : incoming?.flavors || "",
      });
    }
  }, [type, location.state]);

  const handleInputChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSwitchChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.checked }));
  };

  const handleImageUpload = (field) => (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setFormData((prev) => ({ ...prev, [field]: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (
        !formData.name ||
        !formData.description ||
        !formData.price ||
        !formData.category ||
        !formData.flavors
      ) {
        alert(
          "Please fill in all required fields including flavor"
        );
        setLoading(false);
        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Form Data:", formData);
      alert(`Food item ${type === "add" ? "added" : "updated"} successfully!`);
      navigate("/foods");
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 3, minHeight: "100vh" }}>
      {/* Back */}
      <Box
        onClick={() => navigate("/foods")}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          mb: 3,
          cursor: "pointer",
          color: "#1F3C88",
          fontWeight: 600,
          "&:hover": { opacity: 0.7 },
        }}
      >
        <ArrowLeft size={18} /> Back to Foods
      </Box>

      <Grid container spacing={3}>
        {/* LEFT SIDE - FORM SECTIONS */}
        <Grid item size={{ xs: 12, md: 8 }}>
          {/* Food Info */}
          <Paper
            sx={{
              p: 3,
              mb: 3,
              borderRadius: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            <Typography variant="h6" fontWeight="600" mb={2}>
              Food Information
            </Typography>
            <Grid container spacing={2}>
              <Grid item size={{ xs: 12 }}>
                <TextInput
                  showLabel="Food Name *"
                  placeholder="Enter food name"
                  value={formData.name}
                  onChange={handleInputChange("name")}
                  fullWidth
                />
              </Grid>
              <Grid item size={{ xs: 12 }}>
                <TextInput
                  showLabel="Description *"
                  placeholder="Enter food description"
                  value={formData.description}
                  onChange={handleInputChange("description")}
                  multiline
                  rows={3}
                  fullWidth
                />
              </Grid>
            </Grid>
          </Paper>

          {/* Pricing */}
          <Paper
            sx={{
              p: 3,
              mb: 3,
              borderRadius: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            <Typography variant="h6" fontWeight="600" mb={2}>
              Pricing
            </Typography>
            <Grid container spacing={2}>
              <Grid item size={{ xs: 12, sm: 6 }}>
                <TextInput
                  showLabel="Price (Rs.) *"
                  placeholder="Enter price"
                  type="number"
                  value={formData.price}
                  onChange={handleInputChange("price")}
                  fullWidth
                />
              </Grid>
              <Grid item size={{ xs: 12, sm: 6 }}>
                <TextInput
                  showLabel="Discount (%)"
                  placeholder="Enter discount"
                  type="number"
                  value={formData.discount}
                  onChange={handleInputChange("discount")}
                  fullWidth
                />
              </Grid>
              <Grid item size={{ xs: 12, sm: 6 }}>
                <Typography
                  fontWeight="500"
                  mb={1}
                  textAlign={"left"}
                  color={"#000"}
                >
                  Select Category *
                </Typography>
                <CustomSelect
                  placeholder="Select Category *"
                  value={formData.category}
                  onChange={handleInputChange("category")}
                  fullWidth
                >
                  {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </CustomSelect>
              </Grid>
              <Grid item size={{ xs: 12, sm: 6 }}>
                <Typography
                  fontWeight="500"
                  mb={1}
                  textAlign={"left"}
                  color={"#000"}
                >
                  Select Flavor *
                </Typography>
                <CustomSelect
                  placeholder="Select flavor *"
                  value={formData.flavors}
                  onChange={(e) => {
                    setFormData((prev) => ({
                      ...prev,
                      flavors: e.target.value,
                    }));
                  }}
                  fullWidth
                >
                  {flavors
                    .filter((flavor) => flavor.isActive)
                    .map((flavor) => (
                      <MenuItem key={flavor.id} value={flavor.id}>
                        <Box>
                          <Typography variant="body2" fontWeight="500">
                            {flavor.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {flavor.category} - {flavor.description}
                          </Typography>
                        </Box>
                      </MenuItem>
                    ))}
                </CustomSelect>
              </Grid>
              <Grid item size={{ xs: 12, sm: 6 }}>
                <Typography
                  fontWeight="500"
                  mb={1}
                  textAlign={"left"}
                  color={"#000"}
                >
                  Status
                </Typography>
                <CustomSelect
                  placeholder="Select Status"
                  value={formData.status}
                  onChange={handleInputChange("status")}
                  fullWidth
                >
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Inactive">Inactive</MenuItem>
                </CustomSelect>
              </Grid>
            </Grid>
          </Paper>

          {/* Images */}
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            <Typography variant="h6" fontWeight="500" mb={2}>
              Images
            </Typography>
            <Grid container spacing={2}>
              <Grid item size={{ xs: 12, sm: 6 }}>
                <Typography fontWeight="600" mb={1}>
                  Food Image
                </Typography>
                <Box
                  sx={{
                    border: "2px dashed #bbb",
                    borderRadius: "12px",
                    p: 3,
                    textAlign: "center",
                    cursor: "pointer",
                    "&:hover": {
                      borderColor: "#1F3C88",
                      background: "#f1f5ff",
                    },
                  }}
                  onClick={() => document.getElementById("food-image").click()}
                >
                  {formData.image ? (
                    <Avatar
                      src={formData.image}
                      sx={{ width: 100, height: 100, mx: "auto" }}
                    />
                  ) : (
                    <>
                      <Upload size={36} color="#666" />
                      <Typography mt={1} color="text.secondary">
                        Click to upload
                      </Typography>
                    </>
                  )}
                </Box>
                <input
                  id="food-image"
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImageUpload("image")}
                />
              </Grid>

              <Grid item size={{ xs: 12, sm: 6 }}>
                <Typography fontWeight="600" mb={1}>
                  Cover Image
                </Typography>
                <Box
                  sx={{
                    border: "2px dashed #bbb",
                    borderRadius: "12px",
                    p: 3,
                    textAlign: "center",
                    cursor: "pointer",
                    "&:hover": {
                      borderColor: "#BE1E2D",
                      background: "#fff5f5",
                    },
                  }}
                  onClick={() => document.getElementById("cover-image").click()}
                >
                  {formData.coverImage ? (
                    <Avatar
                      src={formData.coverImage}
                      sx={{ width: 100, height: 100, mx: "auto" }}
                    />
                  ) : (
                    <>
                      <Upload size={36} color="#666" />
                      <Typography mt={1} color="text.secondary">
                        Click to upload
                      </Typography>
                    </>
                  )}
                </Box>
                <input
                  id="cover-image"
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImageUpload("coverImage")}
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* RIGHT SIDE - PREVIEW */}
        <Grid item size={{ xs: 12, md: 4 }}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            <Typography variant="h6" fontWeight="600" mb={2}>
              Live Preview
            </Typography>
            <Box
              sx={{
                borderRadius: 3,
                overflow: "hidden",
                border: "1px solid #eee",
              }}
            >
              {formData.image && (
                <img
                  src={formData.image}
                  alt="preview"
                  style={{ width: "100%", height: 150, objectFit: "cover" }}
                />
              )}
              <Box p={2}>
                <Typography variant="h6">
                  {formData.name || "Food Name"}
                </Typography>
                <Typography color="text.secondary" mb={1}>
                  {formData.description || "Food description here..."}
                </Typography>
                {formData?.flavors && (
                  <Box sx={{ mb: 1 }}>
                    <Typography variant="body2" fontWeight="500" mb={0.5}>
                      Flavors:
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {(() => {
                        const selected = flavors.find((f) => f.id === formData.flavors);
                        return (
                          <Chip
                            key={formData.flavors}
                            label={selected?.name || formData.flavors}
                            size="small"
                            sx={{ bgcolor: "#e3f2fd", fontSize: "10px" }}
                          />
                        );
                      })()}
                    </Box>
                  </Box>
                )}
                <Typography fontWeight="500" color="error.main">
                  Rs. {formData.price || "0"}
                </Typography>
                {formData.discount > 0 && (
                  <Typography color="success.main" variant="body2">
                    {formData.discount}% OFF
                  </Typography>
                )}
                <Box display="flex" alignItems="center" mt={1}>
                  <Star size={16} color="#fbc02d" fill="#fbc02d" />
                  <Typography ml={0.5}>{formData?.rating || "0.0"}</Typography>
                </Box>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* ACTIONS */}
      <Box display="flex" justifyContent="flex-end" gap={2} mt={4}>
        <CustomButton
          btnLabel="Cancel"
          handlePressBtn={() => navigate("/foods")}
          variant="outlined"
          disabled={loading}
          width="120px"
        />
        <CustomButton
          btnLabel={type === "add" ? "Add Food" : "Update Food"}
          handlePressBtn={handleSubmit}
          variant="authbutton"
          loading={loading}
          width="150px"
        />
      </Box>
    </Box>
  );
};

export default AddEditFood;
