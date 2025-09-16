import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  MenuItem,
  Avatar,
  Chip,
  FormHelperText,
} from "@mui/material";
import Select from "react-select";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, Upload, Star } from "lucide-react";
import { useSnackbar } from "notistack";
import TextInput from "../../../components/textInput";
import CustomSelect from "../../../components/customSelect";
import CustomButton from "../../../components/customButton";
import { foodCreate, foodUpdate } from "../../../api/Modules/foodsFn";
import { foodFlavorList } from "../../../api/Modules/foodsFlavor";
import { foodCategoryList } from "../../../api/Modules/foodsCategory";
import { uploadToCloudinary } from "../../../api/Modules/claudinary";
import {
  validateField,
  validateImageFile,
} from "../../../utils/validationConstants";
import useUserStore from "../../../zustand/useUserStore";

const AddEditFood = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const id = location.state?.foodData?._id;
  const { type } = useParams();
  const { user } = useUserStore();
  const { enqueueSnackbar } = useSnackbar();
  
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [flavors, setFlavors] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
    coverImage: "",
    price: "",
    discount: "",
    category: "",
    flavors: [],
    rating: 0,
    status: "Active",
  });

  const [errors, setErrors] = useState({});

  // Validation rules
  const validationRules = {
    name: { required: true, message: "Food name is required" },
    description: { required: true, message: "Description is required" },
    price: {
      required: true,
      message: "Price is required",
      pattern: /^\d+(\.\d{1,2})?$/,
      patternMessage: "Please enter a valid price",
    },
    discount: {
      required: false,
      pattern: /^\d+(\.\d{1,2})?$/,
      patternMessage: "Please enter a valid discount percentage",
    },
    category: { required: false, message: "Category is optional" },
    flavors: { required: false, message: "Flavors are optional" },
  };

  // Fetch categories and flavors
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoryResponse, flavorResponse] = await Promise.all([
          foodCategoryList(),
          foodFlavorList()
        ]);

        if (categoryResponse?.status === 200 || categoryResponse?.status === 201) {
          setCategories(categoryResponse.data.data.categories || []);
        }

        if (flavorResponse?.status === 200 || flavorResponse?.status === 201) {
          setFlavors(flavorResponse.data.data.foodFlavors || []);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // Set form data for edit mode
  useEffect(() => {
    if (type === "edit" && location.state?.foodData) {
      const incoming = location.state.foodData;
      
      // Process flavors - convert array of objects to array of IDs
      let processedFlavors = [];
      const flavorsData = incoming?.foodFlavors || incoming?.flavors || [];
      
      if (Array.isArray(flavorsData)) {
        processedFlavors = flavorsData.map(flavor => 
          typeof flavor === 'string' ? flavor : flavor._id
        );
      }
      
      setFormData({
        ...incoming,
        category: incoming?.category?._id || incoming?.category || "",
        flavors: processedFlavors,
        status: incoming?.isAvailable === true ? "Active" : "Inactive",
      });
    }
  }, [type, location.state]);

  // Validation function
  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    Object.keys(validationRules).forEach((field) => {
      const rule = validationRules[field];
      const value = formData[field];
      const error = validateField(value, rule);

      if (error) {
        newErrors[field] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (field) => (event) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleImageUpload = (field) => async (event) => {
    const file = event.target.files[0];
    if (file) {
      const validationError = validateImageFile(file);
      if (validationError) {
        enqueueSnackbar(validationError, { variant: "error" });
        return;
      }

      setUploading(true);
      try {
        const uploadResult = await uploadToCloudinary(file, "food-images");
        if (uploadResult.success) {
          setFormData((prev) => ({ ...prev, [field]: uploadResult.url }));
          enqueueSnackbar("Image uploaded successfully!", { variant: "success" });
        } else {
          enqueueSnackbar("Failed to upload image", { variant: "error" });
        }
      } catch (error) {
        console.error("Upload error:", error);
        enqueueSnackbar("Error uploading image", { variant: "error" });
      } finally {
        setUploading(false);
      }
    }
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      enqueueSnackbar("Please fix the validation errors", { variant: "error" });
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: formData.name,
        description: formData.description,
        image: formData.image,
        price: parseFloat(formData.price),
        category: formData.category || null,
        foodFlavors: formData.flavors || [],
        discount: parseFloat(formData.discount) || 0,
        isAvailable: formData.status === "Active",
      };

      const response = type === "add" 
        ? await foodCreate(payload)
        : await foodUpdate(id, payload);

      if (response?.status === 200 || response?.status === 201) {
        enqueueSnackbar(
          `Food item ${type === "add" ? "added" : "updated"} successfully!`,
          { variant: "success" }
        );
        navigate("/foods");
      } else {
        enqueueSnackbar(response?.data?.message || "Operation failed", {
          variant: "error",
        });
      }
    } catch (error) {
      console.error("Error:", error);
      enqueueSnackbar("Something went wrong!", { variant: "error" });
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
                  error={!!errors.name}
                  helperText={errors.name}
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
                  error={!!errors.description}
                  helperText={errors.description}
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
                  error={!!errors.price}
                  helperText={errors.price}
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
                  error={!!errors.discount}
                  helperText={errors.discount}
                />
              </Grid>
              <Grid item size={{ xs: 12, sm: 6 }}>
                <Typography
                  fontWeight="500"
                  mb={1}
                  textAlign={"left"}
                  color={"#000"}
                >
                  Select Category (Optional)
                </Typography>
                <CustomSelect
                  placeholder="Select Category (Optional)"
                  value={formData.category}
                  onChange={handleInputChange("category")}
                  fullWidth
                  error={!!errors.category}
                >
                  {categories.map((category) => (
                    <MenuItem key={category._id} value={category._id}>
                      {category.name}
                    </MenuItem>
                  ))}
                </CustomSelect>
                {errors.category && (
                  <FormHelperText error>{errors.category}</FormHelperText>
                )}
              </Grid>
              <Grid item size={{ xs: 12, sm: 6 }}>
                <Typography
                  fontWeight="500"
                  mb={1}
                  textAlign={"left"}
                  color={"#000"}
                >
                  Select Flavors (Optional - Multiple Selection)
                </Typography>
                <Select
                  isMulti
                  name="flavors"
                  options={flavors.map((flavor) => ({
                    value: flavor._id,
                    label: flavor.name,
                  }))}
                  value={formData.flavors
                    .map((flavorId) => {
                      const flavor = flavors.find((f) => f._id === flavorId);
                      return flavor
                        ? {
                            value: flavor._id,
                            label: flavor.name,
                          }
                        : null;
                    })
                    .filter(Boolean)}
                  onChange={(selectedOptions) => {
                    const selectedValues = selectedOptions
                      ? selectedOptions.map((option) => option.value)
                      : [];
                    setFormData((prev) => ({
                      ...prev,
                      flavors: selectedValues,
                    }));
                    if (errors.flavors) {
                      setErrors((prev) => ({ ...prev, flavors: "" }));
                    }
                  }}
                  placeholder="Select flavors..."
                />
                {errors.flavors && (
                  <FormHelperText error sx={{ mt: 1, ml: 2 }}>
                    {errors.flavors}
                  </FormHelperText>
                )}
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
                  {uploading ? (
                    <Typography color="text.secondary">Uploading...</Typography>
                  ) : formData.image ? (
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
                  {uploading ? (
                    <Typography color="text.secondary">Uploading...</Typography>
                  ) : formData.coverImage ? (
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
                {formData?.flavors && formData.flavors.length > 0 && (
                  <Box sx={{ mb: 1 }}>
                    <Typography variant="body2" fontWeight="500" mb={0.5}>
                      Flavors:
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {formData.flavors.map((flavorId) => {
                        const selected = flavors.find(
                          (f) => f._id === flavorId
                        );
                        return (
                          <Chip
                            key={flavorId}
                            label={selected?.name || flavorId}
                            size="small"
                            sx={{ bgcolor: "#e3f2fd", fontSize: "10px" }}
                          />
                        );
                      })}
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
          loading={loading || uploading}
          width="150px"
        />
      </Box>
    </Box>
  );
};

export default AddEditFood;