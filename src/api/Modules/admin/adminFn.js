import ENDPOINTS from "../../endpoints" ;
import api from "../../index";

const adminLogin = (payload) => api(ENDPOINTS.adminLogin, payload, "post");

const adminForgotPassword = (payload) =>
  api(ENDPOINTS.adminForgotPassword, payload, "post");

const adminResetPassword = (payload) =>
  api(ENDPOINTS.adminResetPassword, payload, "post");

export { adminLogin, adminForgotPassword, adminResetPassword };
