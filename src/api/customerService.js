import api from './axiosInstance';

// ─── Customer CRUD ────────────────────────────────────────────

// GET all customers (paginated)
export const getCustomers = (params = {}) => {
  return api.get('customers/', { params });
};

// GET single customer
export const getCustomer = (id) => {
  return api.get(`customers/${id}/`);
};

// CREATE customer
export const createCustomer = (data) => {
  return api.post('customers/', data);
};

// UPDATE customer
export const updateCustomer = (id, data) => {
  return api.put(`customers/${id}/`, data);
};

// PATCH customer (partial update)
export const patchCustomer = (id, data) => {
  return api.patch(`customers/${id}/`, data);
};

// DELETE customer
export const deleteCustomerById = (id) => {
  return api.delete(`customers/${id}/`);
};

// ─── Custom Actions ───────────────────────────────────────────

// GET current logged-in user's customer profile
export const getCurrentCustomer = () => {
  return api.get('customers/get/');
};

// GET all customers who have at least one agreement
export const getActiveCustomers = () => {
  return api.get('customers/active_customers/');
};