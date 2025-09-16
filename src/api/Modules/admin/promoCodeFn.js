import ENDPOINTS from "../../endpoints";
import api from "../../index";

const createPromoCode = (payload) =>
  api(ENDPOINTS.promoCodeCreate, payload, "post");
const getAllPromos = () => api(ENDPOINTS.promoCodeList, "get");
const getPromoById = (id) => api(`${ENDPOINTS.promoCodeDetail}/${id}`, "get");
const updatePromo = (id, payload) =>
  api(`${ENDPOINTS.promoCodeUpdate}/${id}`, payload, "put");
const deletePromo = (id) => api(`${ENDPOINTS.promoCodeDelete}/${id}`, "delete");

export {
  createPromoCode,
  getAllPromos,
  getPromoById,
  updatePromo,
  deletePromo,
};
