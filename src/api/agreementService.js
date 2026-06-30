import api from './axiosInstance';

export const agreementService = {
  // Get all agreements (supports query params: user_id, page_size)
  getAgreements: async (params = {}) => {
    const response = await api.get('agreements/', { params });
    // Handle paginated (Django Rest Framework) or direct array response
    return response.data?.results || response.data?.data || response.data;
  },

  // Get a single agreement by ID
  getAgreement: async (id) => {
    const response = await api.get(`agreements/${id}/`);
    return response.data?.data || response.data;
  },

  // Create a new agreement
  createAgreement: async (data) => {
    const response = await api.post('agreements/', data);
    return response.data?.data || response.data;
  },

  // Update agreement details
  updateAgreement: async (id, data) => {
    const response = await api.put(`agreements/${id}/`, data);
    return response.data?.data || response.data;
  },

  // Partial update agreement details
  patchAgreement: async (id, data) => {
    const response = await api.patch(`agreements/${id}/`, data);
    return response.data?.data || response.data;
  },

  // Delete an agreement
  deleteAgreement: async (id) => {
    const response = await api.delete(`agreements/${id}/`);
    return response.data;
  },

  // GET utility bills associated with an agreement
  getUtilityBills: async (params = {}) => {
    const response = await api.get('utility-bills/', { params });
    return response.data?.results || response.data;
  },

  // CREATE a utility bill
  createUtilityBill: async (data) => {
    const response = await api.post('utility-bills/', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  // UPDATE/PATCH utility bill status or payment details
  updateUtilityBill: async (id, data) => {
    const response = await api.patch(`utility-bills/${id}/`, data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  }
};
