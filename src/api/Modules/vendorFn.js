import ENDPOINTS from "../endpoints";
import api from "../index";

const vendorCreate = (payload) => api(ENDPOINTS.vendorCreate, payload, "post");
const vendorVerifyOtp = (payload) =>
  api(ENDPOINTS.vendorVerifyOtp, payload, "post");
const vendorLogin = (payload) => api(ENDPOINTS.vendorLogin, payload, "post");
const vendorResendOtp = (payload) =>
  api(ENDPOINTS.vendorResendOtp, payload, "post");
const vendorChangePassword = (payload) =>
  api(ENDPOINTS.vendorChangePassword, payload, "put");
const vendorUpdateProfile = (payload) =>
  api(ENDPOINTS.vendorUpdateProfile, payload, "put");
const vendorProfile = (payload) => api(ENDPOINTS.vendorProfile, payload, "get");

export {
  vendorCreate,
  vendorVerifyOtp,
  vendorLogin,
  vendorResendOtp,
  vendorChangePassword,
  vendorUpdateProfile,
  vendorProfile,
};
