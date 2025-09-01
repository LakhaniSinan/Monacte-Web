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
} from "@mui/material";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Upload,
  Plus,
  Minus,
  X,
  Package,
  DollarSign,
} from "lucide-react";
import TextInput from "../../../components/textInput";
import CustomSelect from "../../../components/customSelect";
import CustomButton from "../../../components/customButton";
import FoodData from "../../../data/FoodData";

const AddEditDeals = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { type } = useParams();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
    basePrice: "",
    discountPrice: "",
    category: "",
    isActive: true,
    items: [],
  });

  const [errors, setErrors] = useState({});

  const categories = [
    "Pizza Combo",
    "Burger Combo",
    "Biryani Combo",
    "Karahi Special",
    "Family Deal",
    "Student Deal",
    "Weekend Special",
  ];

  useEffect(() => {
    if (type === "edit" && location.state?.dealData) {
      const dealData = location.state.dealData;
      setFormData({
        name: dealData.name || "",
        description: dealData.description || "",
        image: dealData.image || "",
        basePrice: dealData.basePrice?.toString() || "",
        discountPrice: dealData.discountPrice?.toString() || "",
        category: dealData.category || "",
        isActive: dealData.isActive || true,
        items: dealData.items || [],
      });
    }
  }, [type, location.state]);

  const handleInputChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setFormData((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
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
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Deal name is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!formData.basePrice || parseFloat(formData.basePrice) <= 0) {
      newErrors.basePrice = "Valid base price is required";
    }

    if (!formData.discountPrice || parseFloat(formData.discountPrice) <= 0) {
      newErrors.discountPrice = "Valid discount price is required";
    }

    if (parseFloat(formData.discountPrice) >= parseFloat(formData.basePrice)) {
      newErrors.discountPrice = "Discount price must be less than base price";
    }

    if (!formData.category) {
      newErrors.category = "Category is required";
    }

    if (formData.items.length === 0) {
      newErrors.items = "At least one item is required in the deal";
    }

    // Validate each item
    formData.items.forEach((item, index) => {
      if (!item.product) {
        newErrors[`item_${index}_product`] = "Product is required";
      }
      if (!item.quantity || item.quantity <= 0) {
        newErrors[`item_${index}_quantity`] = "Valid quantity is required";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const dealData = {
        ...formData,
        basePrice: parseFloat(formData.basePrice),
        discountPrice: parseFloat(formData.discountPrice),
        createdAt: type === "add" ? new Date().toISOString() : undefined,
        updatedAt: new Date().toISOString(),
      };

      console.log("Deal Data:", dealData);
      alert(`Deal ${type === "add" ? "created" : "updated"} successfully!`);
      navigate("/deals");
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const calculateSavings = () => {
    const base = parseFloat(formData.basePrice) || 0;
    const discount = parseFloat(formData.discountPrice) || 0;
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
                  value={formData.discountPrice}
                  onChange={handleInputChange("discountPrice")}
                  error={!!errors.discountPrice}
                  helperText={errors.discountPrice}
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
                  {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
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
            {formData.basePrice && formData.discountPrice && (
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
                        value={item.product?.id || ""}
                        onChange={(e) => {
                          const selectedProduct = FoodData.find(
                            (food) => food.id.toString() === e.target.value
                          );
                          updateDealItem(item.id, "product", selectedProduct);
                        }}
                        error={!!errors[`item_${index}_product`]}
                        helperText={errors[`item_${index}_product`]}
                        fullWidth
                      >
                        <MenuItem value="">Select a product</MenuItem>
                        {FoodData.filter(
                          (food) =>
                            !formData.items.some(
                              (existingItem) =>
                                existingItem.id !== item.id &&
                                existingItem.product?.id === food.id
                            )
                        ).map((food) => (
                          <MenuItem key={food.id} value={food.id.toString()}>
                            <Box
                              display="flex"
                              alignItems="center"
                              gap={1}
                              sx={{ width: "100%" }}
                            >
                              <Avatar
                                src={food.image}
                                sx={{ width: 24, height: 24, borderRadius: 1 }}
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
                                  Rs. {food.price} • {food.category}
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
              onClick={() => document.getElementById("deal-image").click()}
            >
              {formData.image ? (
                <Avatar
                  src={formData.image}
                  sx={{ width: 120, height: 120, mx: "auto" }}
                />
              ) : (
                <>
                  <Upload size={36} color="#666" />
                  <Typography mt={1} color="text.secondary">
                    Click to upload deal image
                  </Typography>
                </>
              )}
            </Box>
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
              {formData.image && (
                <img
                  src={formData.image}
                  alt="deal preview"
                  style={{ width: "100%", height: 150, objectFit: "cover" }}
                />
              )}

              <Box p={2}>
                <Typography variant="h6" fontWeight="600">
                  {formData.name || "Deal Name"}
                </Typography>
                <Typography color="text.secondary" mb={2} variant="body2">
                  {formData.description || "Deal description here..."}
                </Typography>

                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <Typography variant="h6" color="error.main" fontWeight="600">
                    Rs. {formData.discountPrice || "0"}
                  </Typography>
                  {formData.basePrice && formData.discountPrice && (
                    <Typography
                      variant="body2"
                      sx={{ textDecoration: "line-through" }}
                      color="text.secondary"
                    >
                      Rs. {formData.basePrice}
                    </Typography>
                  )}
                </Box>

                {formData.basePrice && formData.discountPrice && (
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
                        Rs. {formData.discountPrice || "0"}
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
