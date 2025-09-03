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
