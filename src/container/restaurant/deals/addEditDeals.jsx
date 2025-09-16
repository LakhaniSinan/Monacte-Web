import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  MenuItem,
  Avatar,
  IconButton,
  Chip,
  Card,
  CardContent,
  Divider,
  CircularProgress,
} from "@mui/material";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, Upload, Plus, X } from "lucide-react";
import TextInput from "../../../components/textInput";
import CustomSelect from "../../../components/customSelect";
import CustomButton from "../../../components/customButton";
import { dealsCreate, dealsUpdate } from "../../../api/Modules/dealsFn";
import { foodCategoryList } from "../../../api/Modules/foodsCategory";
import { foodList } from "../../../api/Modules/foodsFn";
import {
  validateDealForm,
  validateImageFile,
} from "../../../utils/validationConstants";
import { useSnackbar } from "notistack";
import { useCloudinaryUpload } from "../../../utils/cloudinaryUtils";

const AddEditDeals = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { type } = useParams();
  const { enqueueSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [foods, setFoods] = useState([]);

  // Use Cloudinary upload hook
  const cloudinaryUpload = useCloudinaryUpload({
    folder: "deals",
    autoUpload: true,
    showNotifications: true,
  });

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
    basePrice: "",
    dealPrice: "",
    category: "",
    isActive: true,
    items: [],
  });

  const [errors, setErrors] = useState({});

  // Fetch categories and foods on component mount
  useEffect(() => {
    fetchCategories();
    fetchFoods();
  }, []);

  // Load deal data for editing
  useEffect(() => {
    if (type === "edit" && location.state?.dealData) {
      const dealData = location.state.dealData;
      console.log("Edit deal data:", dealData);
      
      // Transform foods array to items array for the form
      const transformedItems = dealData.foods?.map((food, index) => ({
        id: Date.now() + index, // Generate unique ID for form
        product: food.productId, // Map productId to product
        quantity: food.quantity
      })) || [];
      
      console.log("Transformed items:", transformedItems);
      
      setFormData({
        name: dealData.name || "",
        description: dealData.description || "",
        image: dealData.dealImage || "",
        basePrice: dealData.basePrice?.toString() || "",
        dealPrice: dealData.dealPrice?.toString() || "",
        category: dealData.category?._id || dealData.category || "",
        isActive: dealData.status === "Active" || dealData.isActive || true,
        items: transformedItems,
      });

      // Set existing image URL in Cloudinary hook
      if (dealData.dealImage) {
        cloudinaryUpload.setInitialUrls({
          dealImage: dealData.dealImage,
        });
      }
    }
  }, [type, location.state]);

  // Fetch categories from API
  const fetchCategories = async () => {
    try {
      const response = await foodCategoryList("", "");
      if (response?.data?.status === "success") {
        setCategories(response.data.data.categories || []);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
      enqueueSnackbar("Failed to load categories", { variant: "error" });
    }
  };

  // Fetch foods from API
  const fetchFoods = async () => {
    try {
      const response = await foodList();
      if (response?.data?.status === "success") {
        const foodsData = response.data.data.foods || [];
        console.log("Fetched foods:", foodsData);
        setFoods(foodsData);
      }
    } catch (error) {
      console.error("Error fetching foods:", error);
      enqueueSnackbar("Failed to load foods", { variant: "error" });
    }
  };

  const handleInputChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      // Use Cloudinary upload
      await cloudinaryUpload.handleFileChange(event, "dealImage", "deals");
      
      // Clear any existing image errors
      if (errors.image) {
        setErrors((prev) => ({ ...prev, image: "" }));
      }
    }
  };

  const removeImage = () => {
    cloudinaryUpload.removeFile("dealImage");
    setFormData((prev) => ({ ...prev, image: "" }));
  };

  const addItemToDeal = () => {
    const newItem = {
      id: Date.now(),
      product: null,
      quantity: 1,
    };
    setFormData((prev) => ({
      ...prev,
      items: [...prev.items, newItem],
    }));
  };

  const removeItemFromDeal = (itemId) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== itemId),
    }));
  };

  const updateDealItem = (itemId, field, value) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === itemId ? { ...item, [field]: value } : item
      ),
    }));
  };

  const validateForm = () => {
    const newErrors = validateDealForm(formData);
    console.log("Form Data:", formData);
    console.log("Validation Errors:", newErrors);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      enqueueSnackbar("Please fix the validation errors", { variant: "error" });
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        dealImage: cloudinaryUpload.urls.dealImage || formData.image,
        basePrice: parseFloat(formData.basePrice),
        dealPrice: parseFloat(formData.dealPrice),   
        category: formData.category,
        isActive: formData.isActive,
        foods: formData.items.map((item) => ({
          productId: item.product?._id,
          quantity: parseInt(item.quantity),
        })),
      };

      let response;
      if (type === "add") {
        response = await dealsCreate(payload);
      } else {
        const dealId = location.state?.dealData?._id;
        response = await dealsUpdate(dealId, payload);
      }

      if (response?.data?.status === "success") {
        enqueueSnackbar(
          `Deal ${type === "add" ? "created" : "updated"} successfully!`,
          { variant: "success" }
        );
        navigate("/deals");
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

  const calculateSavings = () => {
    const base = parseFloat(formData.basePrice) || 0;
    const discount = parseFloat(formData.dealPrice) || 0;
    return base - discount;
  };

  const calculateSavingsPercentage = () => {
    const base = parseFloat(formData.basePrice) || 0;
    const savings = calculateSavings();
    return base > 0 ? Math.round((savings / base) * 100) : 0;
  };

  return (
    <Box sx={{ p: 3, minHeight: "100vh" }}>
      {/* Back Button */}
      <Box
        onClick={() => navigate("/deals")}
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
        <ArrowLeft size={18} /> Back to Deals
      </Box>

      <Grid container spacing={3}>
        {/* LEFT SIDE - FORM SECTIONS */}
        <Grid item size={{ xs: 12, md: 8 }}>
          {/* Deal Information */}
          <Paper
            sx={{
              p: 3,
              mb: 3,
              borderRadius: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            <Typography variant="h6" fontWeight="600" mb={2}>
              Deal Information
            </Typography>
            <Grid container spacing={2}>
              <Grid item size={{ xs: 12 }}>
                <TextInput
                  showLabel="Deal Name *"
                  placeholder="e.g., Family Feast Deal"
                  value={formData.name}
                  onChange={handleInputChange("name")}
                  error={!!errors.name}
                  helperText={errors.name}
                  fullWidth
                />
              </Grid>
              <Grid item size={{ xs: 12 }}>
                <TextInput
                  showLabel="Description *"
                  placeholder="Describe what's included in this deal..."
                  value={formData.description}
                  onChange={handleInputChange("description")}
                  error={!!errors.description}
                  helperText={errors.description}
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
              Pricing & Category
            </Typography>
            <Grid container spacing={2}>
              <Grid item size={{ xs: 12, sm: 6 }}>
                <TextInput
                  showLabel="Base Price (Rs.) *"
                  placeholder="Enter original price"
                  type="number"
                  value={formData.basePrice}
                  onChange={handleInputChange("basePrice")}
                  error={!!errors.basePrice}
                  helperText={errors.basePrice}
                  fullWidth
                />
              </Grid>
              <Grid item size={{ xs: 12, sm: 6 }}>
                <TextInput
                  showLabel="Deal Price (Rs.) *"
                  placeholder="Enter discounted price"
                  type="number"
                  value={formData.dealPrice}
                  onChange={handleInputChange("dealPrice")}
                  error={!!errors.dealPrice}
                  helperText={errors.dealPrice}
                  fullWidth
                />
              </Grid>
              <Grid item size={{ xs: 12, sm: 6 }}>
                <CustomSelect
                  placeholder="Select Category *"
                  value={formData.category}
                  onChange={handleInputChange("category")}
                  error={!!errors.category}
                  helperText={errors.category}
                  fullWidth
                >
                  {categories?.map((category) => (
                    <MenuItem key={category._id} value={category._id}>
                      {category.name}
                    </MenuItem>
                  ))}
                </CustomSelect>
              </Grid>
              <Grid item size={{ xs: 12, sm: 6 }}>
                <CustomSelect
                  placeholder="Select Status"
                  value={formData.isActive}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      isActive: e.target.value,
                    }))
                  }
                  fullWidth
                >
                  <MenuItem value={true}>Active</MenuItem>
                  <MenuItem value={false}>Inactive</MenuItem>
                </CustomSelect>
              </Grid>
            </Grid>

            {/* Savings Display */}
            {formData.basePrice && formData.dealPrice && (
              <Box
                mt={2}
                p={2}
                sx={{ backgroundColor: "#f8f9fa", borderRadius: 2 }}
              >
                <Typography
                  variant="body2"
                  color="success.main"
                  fontWeight="600"
                >
                  Customer Saves: Rs. {calculateSavings()} (
                  {calculateSavingsPercentage()}% OFF)
                </Typography>
              </Box>
            )}
          </Paper>

          {/* Deal Items */}
          <Paper
            sx={{
              p: 3,
              mb: 3,
              borderRadius: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={2}
            >
              <Box>
                <Typography variant="h6" fontWeight="600">
                  Deal Items ({formData.items.length})
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  fontSize="12px"
                >
                  Add multiple products to create attractive combo deals
                </Typography>
              </Box>
              <CustomButton
                btnLabel="Add Item"
                handlePressBtn={addItemToDeal}
                startIcon={<Plus size={16} />}
                variant="authbutton"
                width="120px"
                height="36px"
              />
            </Box>

            {errors.items && (
              <Typography color="error" variant="body2" mb={2}>
                {errors.items}
              </Typography>
            )}

            {formData.items.map((item, index) => (
              <Card
                key={item.id}
                sx={{
                  mb: 2,
                  border: "1px solid #e0e0e0",
                  backgroundColor: "#fafafa",
                }}
              >
                <CardContent>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={2}
                  >
                    <Box display="flex" alignItems="center" gap={2}>
                      <Typography variant="subtitle1" fontWeight="600">
                        Item #{index + 1}
                      </Typography>
                      {item.product && (
                        <Chip
                          label={item.product.name}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      )}
                    </Box>
                    <IconButton
                      onClick={() => removeItemFromDeal(item.id)}
                      color="error"
                      size="small"
                      sx={{
                        backgroundColor: "#ffebee",
                        "&:hover": { backgroundColor: "#ffcdd2" },
                      }}
                    >
                      <X size={16} />
                    </IconButton>
                  </Box>

                  <Grid container spacing={2}>
                    {/* Product Selection */}
                    <Grid item size={{ xs: 12, sm: 6 }}>
                      <Typography
                        variant="subtitle1"
                        fontWeight="500"
                        mb={1}
                        textAlign={"left"}
                        color={"#000"}
                      >
                        Select Product *
                      </Typography>
                      <CustomSelect
                        placeholder="Select Product *"
                        value={item.product?._id || ""}
                        onChange={(e) => {
                          const selectedProduct = foods.find(
                            (food) => food._id.toString() === e.target.value
                          );
                          console.log("Selected product:", selectedProduct);
                          updateDealItem(item.id, "product", selectedProduct);
                        }}
                        error={!!errors[`item_${index}_product`]}
                        helperText={errors[`item_${index}_product`]}
                        fullWidth
                      >
                        <MenuItem value="">Select a product</MenuItem>
                        {foods
                          .filter(
                            (food) =>
                              !formData.items.some(
                                (existingItem) =>
                                  existingItem.id !== item.id &&
                                  existingItem.product?._id === food._id
                              )
                          )
                          .map((food) => (
                            <MenuItem key={food._id} value={food._id.toString()}>
                              <Box
                                display="flex"
                                alignItems="center"
                                gap={1}
                                sx={{ width: "100%" }}
                              >
                                <Avatar
                                  src={food.imageUrl}
                                  sx={{
                                    width: 24,
                                    height: 24,
                                    borderRadius: 1,
                                  }}
                                >
                                  {food.name.charAt(0)}
                                </Avatar>
                                <Box>
                                  <Typography variant="body2" fontWeight="600">
                                    {food.name}
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    Rs. {food.price} • {food.category.name}
                                  </Typography>
                                </Box>
                              </Box>
                            </MenuItem>
                          ))}
                      </CustomSelect>
                    </Grid>

                    {/* Quantity */}
                    <Grid item size={{ xs: 12, sm: 6 }}>
                      <TextInput
                        showLabel="Quantity *"
                        type="number"
                        value={item.quantity}
                        onChange={(e) =>
                          updateDealItem(
                            item.id,
                            "quantity",
                            parseInt(e.target.value) || 1
                          )
                        }
                        error={!!errors[`item_${index}_quantity`]}
                        helperText={errors[`item_${index}_quantity`]}
                        fullWidth
                        inputProps={{ min: 1 }}
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            ))}
          </Paper>

          {/* Deal Image */}
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            <Typography variant="h6" fontWeight="600" mb={2}>
              Deal Image
            </Typography>
            
            {/* Image Upload Area */}
            <Box
              sx={{
                border: "2px dashed #bbb",
                borderRadius: "12px",
                p: 3,
                textAlign: "center",
                cursor: "pointer",
                position: "relative",
                "&:hover": {
                  borderColor: "#1F3C88",
                  background: "#f1f5ff",
                },
              }}
              onClick={() => document.getElementById("deal-image").click()}
            >
              {(() => {
                const fileInfo = cloudinaryUpload.getFileInfo("dealImage");
                const imageUrl = fileInfo.url || fileInfo.preview || formData.image;
                const isUploading = fileInfo.uploading;
                const hasError = fileInfo.error;

                if (isUploading) {
                  return (
                    <Box>
                      <CircularProgress size={40} sx={{ mb: 1 }} />
                      <Typography variant="body2" color="primary">
                        Uploading image...
                      </Typography>
                    </Box>
                  );
                }

                if (hasError) {
                  return (
                    <Box>
                      <Typography variant="body2" color="error" mb={1}>
                        Upload failed: {hasError}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Click to try again
                      </Typography>
                    </Box>
                  );
                }

                if (imageUrl) {
                  return (
                    <Box position="relative">
                      <Avatar
                        src={imageUrl}
                        sx={{ width: 120, height: 120, mx: "auto" }}
                      />
                      <IconButton
                        onClick={(e) => {
                          e.stopPropagation();
                          removeImage();
                        }}
                        sx={{
                          position: "absolute",
                          top: 0,
                          right: 0,
                          backgroundColor: "error.main",
                          color: "white",
                          "&:hover": {
                            backgroundColor: "error.dark",
                          },
                        }}
                        size="small"
                      >
                        <X size={16} />
                      </IconButton>
                    </Box>
                  );
                }

                return (
                  <>
                    <Upload size={36} color="#666" />
                    <Typography mt={1} color="text.secondary">
                      Click to upload deal image
                    </Typography>
                  </>
                );
              })()}
            </Box>

            {/* Error Display */}
            {cloudinaryUpload.errors.dealImage && (
              <Typography color="error" variant="body2" mt={1}>
                {cloudinaryUpload.errors.dealImage}
              </Typography>
            )}

            <input
              id="deal-image"
              type="file"
              accept="image/*"
              hidden
              onChange={handleImageUpload}
            />
          </Paper>
        </Grid>

        {/* RIGHT SIDE - PREVIEW */}
        <Grid item size={{ xs: 12, md: 4 }}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              position: "sticky",
              top: 20,
            }}
          >
            <Typography variant="h6" fontWeight="600" mb={2}>
              Deal Preview
            </Typography>

            <Box
              sx={{
                borderRadius: 3,
                overflow: "hidden",
                border: "1px solid #eee",
              }}
            >
              {(() => {
                const fileInfo = cloudinaryUpload.getFileInfo("dealImage");
                const imageUrl = fileInfo.url || fileInfo.preview || formData.image;
                return imageUrl && (
                  <img
                    src={imageUrl}
                    alt="deal preview"
                    style={{ width: "100%", height: 150, objectFit: "cover" }}
                  />
                );
              })()}

              <Box p={2}>
                <Typography variant="h6" fontWeight="600">
                  {formData.name || "Deal Name"}
                </Typography>
                <Typography color="text.secondary" mb={2} variant="body2">
                  {formData.description || "Deal description here..."}
                </Typography>

                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <Typography variant="h6" color="error.main" fontWeight="600">
                    Rs. {formData.dealPrice || "0"}
                  </Typography>
                  {formData.basePrice && formData.dealPrice && (
                    <Typography
                      variant="body2"
                      sx={{ textDecoration: "line-through" }}
                      color="text.secondary"
                    >
                      Rs. {formData.basePrice}
                    </Typography>
                  )}
                </Box>

                {formData.basePrice && formData.dealPrice && (
                  <Chip
                    label={`${calculateSavingsPercentage()}% OFF`}
                    color="success"
                    size="small"
                    sx={{ mb: 2 }}
                  />
                )}

                <Divider sx={{ my: 1 }} />

                <Typography variant="body2" fontWeight="600" mb={1}>
                  Includes ({formData.items.length} items):
                </Typography>
                {formData.items.map((item, index) => (
                  <Box
                    key={item.id}
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={0.5}
                  >
                    <Typography variant="body2" color="text.secondary">
                      • {item.quantity}x {item.product?.name || "Product"}
                    </Typography>
                    {item.product && (
                      <Typography variant="caption" color="text.secondary">
                        Rs. {item.product.price * item.quantity}
                      </Typography>
                    )}
                  </Box>
                ))}

                {formData.items.length > 0 && (
                  <>
                    <Divider sx={{ my: 1 }} />
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography variant="body2" fontWeight="600">
                        Total Individual Value:
                      </Typography>
                      <Typography variant="body2" fontWeight="600">
                        Rs.{" "}
                        {formData.items.reduce(
                          (total, item) =>
                            total +
                            (item.product
                              ? item.product.price * item.quantity
                              : 0),
                          0
                        )}
                      </Typography>
                    </Box>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography
                        variant="body2"
                        color="success.main"
                        fontWeight="600"
                      >
                        Your Deal Price:
                      </Typography>
                      <Typography
                        variant="body2"
                        color="success.main"
                        fontWeight="600"
                      >
                        Rs. {formData.dealPrice || "0"}
                      </Typography>
                    </Box>
                  </>
                )}
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* ACTIONS */}
      <Box display="flex" justifyContent="flex-end" gap={2} mt={4}>
        <CustomButton
          btnLabel="Cancel"
          handlePressBtn={() => navigate("/deals")}
          variant="outlined"
          disabled={loading}
          width="120px"
        />
        <CustomButton
          btnLabel={type === "add" ? "Create Deal" : "Update Deal"}
          handlePressBtn={handleSubmit}
          variant="authbutton"
          loading={loading}
          width="150px"
        />
      </Box>
    </Box>
  );
};

export default AddEditDeals;
