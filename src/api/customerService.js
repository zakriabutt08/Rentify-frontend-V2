import api from './axiosInstance';


export const getCurrentCustomer = () => {
  return api.get('customers/get/');
};

export const getActiveCustomers = () => {
  return api.get('customers/active_customers/');
};