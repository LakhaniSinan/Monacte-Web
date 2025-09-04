import api from "../index";
import ENDPOINTS from "../endpoints";

export const dealsList = (name) =>
  api(`${ENDPOINTS.dealsList}?name=${name}`, {}, "get");
export const dealsCreate = (data) => api(ENDPOINTS.dealsCreate, data, "post");
export const dealsUpdate = (id, data) =>
  api(`${ENDPOINTS.dealsUpdate}/${id}`, data, "put");
export const dealsDelete = (id) =>
  api(`${ENDPOINTS.dealsDelete}/${id}`, {}, "delete");
