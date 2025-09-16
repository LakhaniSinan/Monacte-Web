import ENDPOINTS from "../endpoints";
import api from "../index";

const foodCategoryCreate = (payload) =>
  api(ENDPOINTS.foodCategoryCreate, payload, "post");
const foodCategoryUpdate = (id, payload) =>
  api(`${ENDPOINTS.foodCategoryUpdate}/${id}`, payload, "put");
const foodCategoryDelete = (id) =>
  api(`${ENDPOINTS.foodCategoryDelete}/${id}`, {}, "delete");
const foodCategoryList = (status = "", name = "") =>
  api(`${ENDPOINTS.foodCategoryList}?status=${status}&name=${name}`, {}, "get");

const foodCategoryStatusChange = (id, status) =>
  api(`${ENDPOINTS.foodCategoryStatusChange}/${id}`, status, "put");

export {
  foodCategoryCreate,
  foodCategoryUpdate,
  foodCategoryDelete,
  foodCategoryList,
  foodCategoryStatusChange,
};
