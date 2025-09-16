import ENDPOINTS from "../endpoints";
import api from "../index";

const foodFlavorCreate = (payload) =>
  api(ENDPOINTS.foodFlavorCreate, payload, "post");
const foodFlavorUpdate = (id, payload) =>
  api(`${ENDPOINTS.foodFlavorUpdate}/${id}`, payload, "put");
const foodFlavorDelete = (id) =>
  api(`${ENDPOINTS.foodFlavorDelete}/${id}`, {}, "delete");
const foodFlavorList = (status = "", name = "") =>
  api(`${ENDPOINTS.foodFlavorList}?status=${status}&name=${name}`, {}, "get");
const foodFlavorStatusChange = (id, payload) =>
  api(`${ENDPOINTS.foodFlavorStatusChange}/${id}`, payload, "put");

export {
  foodFlavorCreate,
  foodFlavorUpdate,
  foodFlavorDelete,
  foodFlavorList,
  foodFlavorStatusChange,
};
