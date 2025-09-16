import ENDPOINTS from "../endpoints";
import api from "../index";

const foodCreate = (payload) => api(ENDPOINTS.foodCreate, payload, "post");
const foodUpdate = (id, payload) =>
  api(`${ENDPOINTS.foodUpdate}/${id}`, payload, "put");
const foodDelete = (id) => api(`${ENDPOINTS.foodDelete}/${id}`, {}, "delete");
const foodList = () => api(ENDPOINTS.foodList, {}, "get");

const foodStatusUpdate = (id, payload) =>
  api(`${ENDPOINTS.foodStatusUpdate}/${id}`, payload, "put");

export { foodCreate, foodUpdate, foodDelete, foodList, foodStatusUpdate };
