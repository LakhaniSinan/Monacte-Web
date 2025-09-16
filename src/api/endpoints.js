// 📦 API Endpoints

export const constants = {};

export const apiHeaders = {
  contentType: "Content-Type",
  application_json: "application/json",
  multipart_data: "multipart/form-data",
  language: "LANG",
  authorization: "Authorization",
};
const ENDPOINTS = {
  vendorCreate: "restaurant-register",
  vendorVerifyOtp: "restaurant-verify-otp",
  vendorLogin: "restaurant-login",
  vendorResendOtp: "restaurant-resend-otp",
  vendorChangePassword: "restaurant-change-password",
  vendorUpdateProfile: "restaurant-update-profile",
  vendorProfile: "restaurant-profile",

  //Food Endpoints
  foodCreate: "create-food",
  foodUpdate: "update-food",
  foodDelete: "delete-food",
  foodList: "restaurant/my-foods",
  foodStatusUpdate: "update-food-status",

  //food category endpoints

  foodCategoryCreate: "create-category",
  foodCategoryList: "get-all-categories-by-restaurant",
  foodCategoryDetail: "get-category-by-id",
  foodCategoryUpdate: "update-category",
  foodCategoryDelete: "delete-category",
  foodCategoryStatusChange: "update-category-status",

  //foods flavor endpoints

  foodFlavorCreate: "create-food-flavor",
  foodFlavorList: "all-food-flavors",
  foodFlavorDetail: "get-food-flavor",
  foodFlavorUpdate: "update-food-flavor",
  foodFlavorStatusChange: "update-food-flavor-status",
  foodFlavorDelete: "delete-food-flavor",


  //deals endpoints


  dealsList: "restaurant/my-deals",
  dealsCreate: "create-deal",
  dealsUpdate: "update-deal",
  dealsDelete: "delete-deal",

  //admin endpoints
  adminLogin: "admin-login",
  adminForgotPassword: "admin-forgot-password",
  adminResetPassword: "admin-reset-password",

  //promo code endpoints
  promoCodeCreate: "create-promo-code",
  promoCodeList: "get-all-promo-codes",
  promoCodeDetail: "get-promo-code-by-id",
  promoCodeUpdate: "update-promo-code",
  promoCodeDelete: "delete-promo-code",

};

export default ENDPOINTS;
