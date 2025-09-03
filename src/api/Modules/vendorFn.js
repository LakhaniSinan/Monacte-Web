import ENDPOINTS from "../endpoints";
import api from "../index";

const restaurantRegister = (payload) =>
  api(ENDPOINTS.vendorCreate, payload, "post");
const restaurantVerifyOtp = (payload) =>
  api(ENDPOINTS.vendorVerifyOtp, payload, "post");
const restaurantLogin = (payload) =>
  api(ENDPOINTS.vendorLogin, payload, "post");
const restaurantResendOtp = (payload) =>
  api(ENDPOINTS.vendorResendOtp, payload, "post");
const restaurantChangePassword = (payload) =>
  api(ENDPOINTS.vendorChangePassword, payload, "put");
const restaurantUpdateProfile = (payload) => {
  return api(ENDPOINTS.vendorUpdateProfile, payload, "put", false);
};
const restaurantProfile = () =>
  api(ENDPOINTS.vendorProfile, "get");

export {
  restaurantRegister,
  restaurantVerifyOtp,
  restaurantLogin,
  restaurantResendOtp,
  restaurantChangePassword,
  restaurantUpdateProfile,
  restaurantProfile,
};
