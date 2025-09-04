// Validation Constants for Forms
export const VALID_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg", 
  "image/png",
  "image/webp",
];

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export const VENDOR_REGISTRATION_RULES = {
  firstName: { required: true, message: "First name is required" },
  lastName: { required: true, message: "Last name is required" },
  email: {
    required: true,
    message: "Email is required",
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    patternMessage: "Please enter a valid email address",
  },
  phone: {
    required: true,
    message: "Phone number is required",
    pattern: /^[0-9+\-\s()]+$/,
    patternMessage: "Please enter a valid phone number",
  },
  password: {
    required: true,
    message: "Password is required",
    minLength: 6,
    minLengthMessage: "Password must be at least 6 characters",
  },
  storeName: { required: true, message: "Restaurant name is required" },
  storeAddress: { required: false, message: "Store address is optional" },
  city: { required: false, message: "City is optional" },
  state: { required: false, message: "State/Province is optional" },
  restaurantImage: { required: false, message: "Restaurant image is optional" },
  licenseImage: { required: false, message: "License image is optional" },
};

// Generic validation function
export const validateField = (value, rule) => {
  if (rule.required && (!value || (typeof value === "string" && !value.trim()))) {
    return rule.message;
  }
  
  if (rule.pattern && value && !rule.pattern.test(value)) {
    return rule.patternMessage;
  }
  
  if (rule.minLength && value && value.length < rule.minLength) {
    return rule.minLengthMessage;
  }
  
  return null;
};

// Image validation function
export const validateImageFile = (file) => {
  if (!VALID_IMAGE_TYPES.includes(file.type)) {
    return "Please select a valid image file (JPEG, PNG, WebP)";
  }
  
  if (file.size > MAX_FILE_SIZE) {
    return "File size should be less than 5MB";
  }
  
  return null;
};

// Deals validation rules
export const DEALS_VALIDATION_RULES = {
  name: { 
    required: true, 
    message: "Deal name is required",
    minLength: 3,
    minLengthMessage: "Deal name must be at least 3 characters"
  },
  description: { 
    required: true, 
    message: "Description is required",
    minLength: 10,
    minLengthMessage: "Description must be at least 10 characters"
  },
  basePrice: { 
    required: true, 
    message: "Base price is required",
    min: 1,
    minMessage: "Base price must be greater than 0"
  },
  dealPrice: { 
    required: true, 
    message: "Discount price is required",
    min: 1,
    minMessage: "Discount price must be greater than 0"
  },
  category: { 
    required: true, 
    message: "Category is required" 
  },
  items: { 
    required: true, 
    message: "At least one item is required in the deal" 
  }
};

// Deal item validation rules
export const DEAL_ITEM_VALIDATION_RULES = {
  product: { 
    required: true, 
    message: "Product is required" 
  },
  quantity: { 
    required: true, 
    message: "Quantity is required",
    min: 1,
    minMessage: "Quantity must be at least 1"
  }
};

// Simple deal validation function
export const validateDealForm = (formData) => {
  const errors = {};

  console.log("Validating form data:", formData);

  // Basic field validation
  if (!formData.name || formData.name.trim().length < 3) {
    errors.name = "Deal name must be at least 3 characters";
  }

  if (!formData.description || formData.description.trim().length < 10) {
    errors.description = "Description must be at least 10 characters";
  }

  if (!formData.basePrice || parseFloat(formData.basePrice) <= 0) {
    errors.basePrice = "Base price must be greater than 0";
  }

  if (!formData.dealPrice || parseFloat(formData.dealPrice) <= 0) {
    errors.dealPrice = "Discount price must be greater than 0";
  }

  if (!formData.category || formData.category === "") {
    errors.category = "Category is required";
  }

  // Validate discount price is less than base price
  const basePrice = parseFloat(formData.basePrice);
  const dealPrice = parseFloat(formData.dealPrice);
  if (basePrice && dealPrice && dealPrice >= basePrice) {
    errors.dealPrice = "Discount price must be less than base price";
  }

  // Validate items
  if (!formData.items || formData.items.length === 0) {
    errors.items = "At least one item is required";
  } else {
    formData.items.forEach((item, index) => {
      console.log(`Item ${index}:`, item);
      if (!item.product) {
        errors[`item_${index}_product`] = "Product is required";
      }
      if (!item.quantity || parseInt(item.quantity) <= 0) {
        errors[`item_${index}_quantity`] = "Quantity must be at least 1";
      }
    });
  }

  console.log("Validation errors:", errors);
  return errors;
};